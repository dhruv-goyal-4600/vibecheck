# VibeCheck — Backend Specification (v3)

> **Purpose**: Complete data contracts, schemas, API endpoints, and implementation plan for the VibeCheck MERN backend. Incorporates all review feedback.

---

## 1. Current Frontend → Backend Migration Map

| Feature | Current Source | Backend Replacement |
|---|---|---|
| **Auth** | `localStorage('vibeCheckUser')` | `POST /api/auth/signup`, `POST /api/auth/login` |
| **Discovery Feed** | `mockData.js` + `localStorage('publishedJournals')` | `GET /api/journals` (public, published only) |
| **Create Story** | Form → `localStorage('publishedJournals')` | `POST /api/journals` (status: published) |
| **Save Draft** | `localStorage('vibeCheckDraft')` | `POST /api/journals` (status: draft) |
| **Published Journal** | `location.state` from router | `GET /api/journals/:id` |
| **User Profile** | Hardcoded mock data | `GET /api/users/:id/profile` |
| **My Travelogue** | Hardcoded `mockEntries` | `GET /api/journals/me` (user's own journals) |
| **My Drafts** | `localStorage('vibeCheckDraft')` | `GET /api/journals/me?status=draft` |
| **Save/Bookmark Trip** | `localStorage('savedTrips')` | `POST/DELETE /api/users/me/saved/:journalId` |

---

## 2. Database Schemas

### 2.1 User Schema

```javascript
// models/User.js
const userSchema = new Schema({
  name:              { type: String, required: true, trim: true },
  email:             { type: String, required: true, unique: true, lowercase: true },
  password:          { type: String, required: true },             // bcrypt hashed
  avatar:            { type: String, default: '' },                 // Cloudinary URL
  bio:               { type: String, default: '' },
  memberSince:       { type: Date, default: Date.now },

  // ── Saved/Bookmarked Journals ──
  savedJournals:     [{ type: ObjectId, ref: 'Journal' }],

  // ── Gamification Stats (updated via hooks/aggregation) ──
  totalKm:           { type: Number, default: 0 },
  continentsVisited: [{ type: String, enum: [
                         'Asia', 'Europe', 'Africa', 'North America',
                         'South America', 'Oceania', 'Antarctica'
                     ]}],

}, { timestamps: true });                                           // auto createdAt + updatedAt

// ── Index for email lookups ──
userSchema.index({ email: 1 });
```

> [!NOTE]
> `totalKm` and `continentsVisited` are stored in the schema for now. We'll implement the frontend display later. These can be updated manually by the user or computed via aggregation when journals include location coordinates.

**Frontend receives (after login):**
```json
{
  "_id": "665a...",
  "name": "Alex Wanderer",
  "email": "alex@example.com",
  "avatar": "https://res.cloudinary.com/...",
  "memberSince": "2024-10-01T...",
  "token": "eyJhb..."
}
```

---

### 2.2 Journal Schema

```javascript
// models/Journal.js
const journalSchema = new Schema({
  // ── Author ──
  author:              { type: ObjectId, ref: 'User', required: true },

  // ── Status & Visibility ──
  status:              { type: String, enum: ['draft', 'published'], default: 'draft' },
  shareWithCommunity:  { type: Boolean, default: true },
  publishedAt:         { type: Date, default: null },

  // ── Core Content ──
  title:               { type: String, required: true },
  location:            { type: String, required: true },
  category:            { type: String, enum: [
                           'Solo Wander', 'Weekend Getaway', 'Luxury Escape',
                           'Foodie Trail', 'Budget Backpacker', 'Other'
                       ], default: 'Solo Wander' },
  coverImage:          { type: String, default: '' },              // Cloudinary URL
  summary:             { type: String, default: '' },

  // ── Dates ──
  startDate:           { type: Date },
  endDate:             { type: Date },

  // ── Transport ──
  transport:           [{ type: String, enum: [
                           'Plane', 'Train', 'Bus', 'Car',
                           'Ferry', 'Scooter', 'Bicycle', 'On Foot', 'Other'
                       ]}],

  // ── Budget (₹ INR) ──
  budgetBreakdown:     [{
    category:          { type: String, required: true },
    amount:            { type: Number, required: true, min: 0 }
  }],
  totalBudget:         { type: Number, default: 0 },

  // ── Vibes ──
  initialVibe:         { type: String },
  finalEnergy:         { type: String },

  // ── Photos / Milestones ──
  photos:              [{
    src:               { type: String },                           // Cloudinary URL
    vibes:             [String],
    caption:           { type: String },
    details:           { type: String }
  }],

  // ── Green & Red Flags ──
  greenFlags:          [String],
  redFlags:            [String],

  // ── Display ──
  rotate:              { type: String, enum: ['left', 'right'], default: 'left' },

}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });


// ── Virtual: formatted budget string ──
journalSchema.virtual('budgetFormatted').get(function() {
  return `₹${(this.totalBudget || 0).toLocaleString('en-IN')}`;
});


// ── Pre-save: compute totalBudget ──
journalSchema.pre('save', function(next) {
  // Robust: reset to 0 if breakdown is empty or missing
  this.totalBudget = (this.budgetBreakdown && this.budgetBreakdown.length > 0)
    ? this.budgetBreakdown.reduce((sum, item) => sum + (item.amount || 0), 0)
    : 0;

  // Set publishedAt on first publish
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  next();
});


// ── Indexes ──

// Discovery Feed: filters by status + shareWithCommunity, sorts by publishedAt
journalSchema.index({ status: 1, shareWithCommunity: 1, publishedAt: -1 });

// User's own journals: filters by author + status
journalSchema.index({ author: 1, status: 1 });

// Category filter on Discovery Feed
journalSchema.index({ category: 1 });

// Text search on title, location, summary
journalSchema.index({ title: 'text', location: 'text', summary: 'text' });
```

---

## 3. Data Flow — What Each Page Fetches

### 3.1 Discovery Feed (Explorer Page)

```
GET /api/journals?category=All&search=&page=1&limit=20
```

**Server logic:**
- Only returns journals where `status === 'published'` AND `shareWithCommunity === true`
- If user is logged in (JWT in header), computes `isSaved` per card

> [!IMPORTANT]
> **`isSaved` Performance**: Convert `user.savedJournals` to a `Set` once at the top of the controller, then do `O(1)` lookups per card instead of `Array.includes()` per iteration.
>
> ```javascript
> const savedSet = new Set(
>   (req.user?.savedJournals || []).map(id => id.toString())
> );
> // Then per journal:
> isSaved: savedSet.has(journal._id.toString())
> ```

**Card response (trimmed — only what the frontend card needs):**
```json
{
  "journals": [
    {
      "_id": "663f...",
      "title": "Chasing the Dragon's Breath in Sapa",
      "location": "Vietnam",
      "category": "Weekend Getaway",
      "coverImage": "https://res.cloudinary.com/.../cover_abc.jpg",
      "summary": "The morning fog here doesn't just sit...",
      "totalBudget": 24500,
      "budgetFormatted": "₹24,500",
      "rotate": "left",
      "publishedAt": "2024-10-15T10:30:00Z",
      "author": {
        "_id": "665a...",
        "name": "Alex Wanderer",
        "avatar": "https://res.cloudinary.com/..."
      },
      "isSaved": false
    }
  ],
  "total": 42,
  "page": 1,
  "totalPages": 3
}
```

> [!TIP]
> **No `budgetBreakdown` or `photos` in card response** — those are heavy arrays only needed on the detail page. The card only needs `totalBudget` (formatted as `₹${totalBudget.toLocaleString('en-IN')}` on frontend).

---

### 3.2 Published Journal Detail Page

```
GET /api/journals/:id
```

**Full response (all fields needed for detail view):**
```json
{
  "_id": "663f...",
  "title": "Journey to Oaxaca",
  "location": "Oaxaca, Mexico",
  "coverImage": "https://res.cloudinary.com/.../cover_123.jpg",
  "summary": "Touching down in Oaxaca felt like...",
  "totalBudget": 18400,
  "budgetFormatted": "₹18,400",
  "budgetBreakdown": [
    { "category": "Lodging", "amount": 8200 },
    { "category": "Street Food", "amount": 2400 },
    { "category": "Tastings", "amount": 4500 },
    { "category": "Transport", "amount": 3300 }
  ],
  "startDate": "2024-10-12",
  "endDate": "2024-10-20",
  "transport": ["Plane", "Bus"],
  "initialVibe": "Serene",
  "finalEnergy": "Ethereal",
  "photos": [
    { "src": "https://res.cloudinary.com/.../photo1.jpg", "vibes": ["Hidden Gem"], "caption": "...", "details": "..." }
  ],
  "greenFlags": ["Great walkability in the neighborhood"],
  "redFlags": ["Avoid crowded temples after 10 AM"],
  "shareWithCommunity": true,
  "status": "published",
  "publishedAt": "2024-10-22T14:00:00Z",
  "author": {
    "_id": "665a...",
    "name": "Alex Wanderer",
    "avatar": "https://res.cloudinary.com/..."
  },
  "isSaved": false
}
```

---

### 3.3 User Profile Page

```
GET /api/users/:id/profile          → public profile (someone else's)
GET /api/users/me/profile           → own profile
```

**Server logic:**
- Public profile: returns only `status: 'published'` + `shareWithCommunity: true` journals
- Own profile: returns ALL journals (published + drafts + hidden)
- `totalDrafts` is **only included when `req.user._id === profile._id`**

**Response:**
```json
{
  "user": {
    "_id": "665a...",
    "name": "Elena Thorne",
    "avatar": "https://res.cloudinary.com/...",
    "bio": "Wanderer. Writer. Bread enthusiast.",
    "memberSince": "2021-10-01T...",
    "totalKm": 12450,
    "continentsVisited": ["Asia", "Europe"]
  },
  "stats": {
    "totalJournals": 14,
    "uniqueLocations": ["Vietnam", "Kyoto, Japan", "Dubai, UAE"],
    "totalDrafts": 3
  },
  "journals": [
    {
      "_id": "663f...",
      "title": "Whispers of the Grand Canal",
      "coverImage": "https://res.cloudinary.com/...",
      "summary": "The sunrise over Venice felt different...",
      "location": "Venice, Italy",
      "publishedAt": "2024-05-10T...",
      "totalBudget": 95000,
      "budgetFormatted": "₹95,000",
      "status": "published"
    }
  ]
}
```

> [!IMPORTANT]
> **`totalDrafts` is conditional**: The controller checks `req.user?._id.toString() === profileId` before including `totalDrafts` in the stats. Public viewers never see draft counts.

---

### 3.4 My Drafts

```
GET /api/journals/me?status=draft
```

**Response:**
```json
{
  "journals": [
    {
      "_id": "664b...",
      "title": "Untitled Journey",
      "location": "Goa",
      "status": "draft",
      "totalBudget": 0,
      "updatedAt": "2024-10-18T..."
    }
  ]
}
```

---

## 4. Full API Endpoint Reference

### 4.1 Auth — `/api/auth`

| Method | Endpoint | Auth | Body | Response |
|---|---|---|---|---|
| `POST` | `/signup` | No | `{ name, email, password }` | `{ user, token }` |
| `POST` | `/login` | No | `{ email, password }` | `{ user, token }` |
| `GET` | `/me` | Yes | — | `{ user }` |

---

### 4.2 Journals — `/api/journals`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/` | Optional | Discovery feed — published + shared only (trimmed card data) |
| `GET` | `/me` | Yes | My journals — `?status=draft` or `?status=published` or all |
| `GET` | `/:id` | Optional | Single journal detail (full data) |
| `POST` | `/` | Yes | Create journal (`status: 'draft'` or `'published'`) |
| `PUT` | `/:id` | Yes | Update own journal (edit / auto-save draft) |
| `PUT` | `/:id/publish` | Yes | Draft → published, sets `publishedAt` |
| `DELETE` | `/:id` | Yes | Delete own journal |

**Create/Update Body** (multipart FormData):
```
status:              "draft" | "published"
shareWithCommunity:  true | false
title:               String
location:            String
category:            String
summary:             String
coverImage:          File (image) → uploaded to Cloudinary
startDate:           String (ISO date)
endDate:             String (ISO date)
transport:           JSON string — ["Plane", "Bus"]
budgetBreakdown:     JSON string — [{ category, amount }]
initialVibe:         String
finalEnergy:         String
greenFlags:          JSON string — ["..."]
redFlags:            JSON string — ["..."]
photos:              File[] (images) → uploaded to Cloudinary
```

---

### 4.3 Users — `/api/users`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/:id/profile` | Optional | Public profile (stats + published journals) |
| `GET` | `/me/profile` | Yes | Own profile (stats + all journals incl. drafts) |
| `PUT` | `/me` | Yes | Update own profile (name, bio, avatar) |
| `GET` | `/me/saved` | Yes | Get saved/bookmarked journals (populated) |
| `POST` | `/me/saved/:journalId` | Yes | Bookmark a journal |
| `DELETE` | `/me/saved/:journalId` | Yes | Remove bookmark |

---

## 5. Draft & Publish Workflow

```mermaid
flowchart LR
    A[User opens Create Story] --> B{Has existing draft?}
    B -->|Yes| C[Load draft from API]
    B -->|No| D[Start fresh form]
    C --> E[User edits form]
    D --> E
    E --> F{User action}
    F -->|Save as Draft| G["PUT /api/journals/:id\n(status: draft)"]
    F -->|Auto-save every 30s| G
    F -->|Publish Story| H{"shareWithCommunity\nchecked?"}
    H -->|Yes| I["PUT /api/journals/:id/publish\nshareWithCommunity: true"]
    H -->|No| J["PUT /api/journals/:id/publish\nshareWithCommunity: false"]
    I --> K[Appears on Discovery Feed]
    J --> L[Only on user's own profile]
```

**Key behaviors:**
- **First save**: `POST /api/journals` with `status: 'draft'` — returns `_id`
- **Subsequent saves**: `PUT /api/journals/:id` (auto-save)
- **Publish**: `PUT /api/journals/:id/publish` — sets `status: 'published'`, `publishedAt: now`
- **Unpublish**: `PUT /api/journals/:id` with `status: 'draft'`
- **`shareWithCommunity: false`** + published = visible only on own profile

---

## 5.1 Deferred Image Upload Strategy (Preventing Orphans)

> [!CAUTION]
> **The Problem**: If a user adds 5 photos during editing, they immediately upload to Cloudinary. If the user then closes the tab or hits Cancel without saving, those 5 images become **orphaned** — sitting in Cloudinary storage with no journal referencing them.

**Solution: Upload only on Save/Publish**

```mermaid
flowchart TD
    A[User selects image in form] --> B["Frontend creates local blob URL\n(URL.createObjectURL)"]
    B --> C[Show preview using blob URL]
    C --> D{User action}
    D -->|Closes tab / Cancel| E["Blob auto-garbage-collected\nNo Cloudinary upload happened ✅"]
    D -->|Save Draft / Publish| F["Frontend builds FormData\nwith actual File objects"]
    F --> G["POST/PUT /api/journals\nMulter receives files"]
    G --> H["Server uploads to Cloudinary\nStores returned URLs in DB"]
```

**How it works:**
1. **During editing**: Frontend shows image previews using `URL.createObjectURL(file)` — no server call
2. **On Save/Publish**: Frontend packages all `File` objects into `FormData` and sends to the API
3. **Server receives**: Multer processes the files, uploads to Cloudinary, stores the Cloudinary URLs in the journal document
4. **On Cancel/Close**: Nothing was uploaded — no orphans

**Cleanup Cron (Safety Net):**

For edge cases (e.g. server crash mid-upload, user updates cover image leaving old one unreferenced):

```javascript
// scripts/cleanupOrphanImages.js — run via cron weekly
const cloudinary = require('../config/cloudinary');
const Journal = require('../models/Journal');

async function cleanup() {
  // 1. Get all image URLs currently referenced in journals
  const journals = await Journal.find({}, 'coverImage photos.src');
  const usedUrls = new Set();
  journals.forEach(j => {
    if (j.coverImage) usedUrls.add(j.coverImage);
    j.photos.forEach(p => { if (p.src) usedUrls.add(p.src); });
  });

  // 2. List all images in Cloudinary 'vibecheck' folder
  const { resources } = await cloudinary.api.resources({
    type: 'upload', prefix: 'vibecheck/', max_results: 500
  });

  // 3. Delete orphans (in Cloudinary but not in any journal)
  for (const asset of resources) {
    if (!usedUrls.has(asset.secure_url)) {
      await cloudinary.uploader.destroy(asset.public_id);
      console.log(`Deleted orphan: ${asset.public_id}`);
    }
  }
}
```

> [!TIP]
> Run this as a weekly cron job or a manual admin script. For small-scale apps, running it monthly is fine.

---

## 6. Saved/Bookmark — How `isSaved` Works

**Performance approach** — `Set`-based O(1) lookup:

```javascript
// In journalController.getPublicJournals()

// 1. Convert user's savedJournals array to a Set (once)
const savedSet = new Set(
  (req.user?.savedJournals || []).map(id => id.toString())
);

// 2. Map journals with O(1) isSaved check
const response = journals.map(j => ({
  ...j.toObject(),
  isSaved: savedSet.has(j._id.toString())
}));
```

> [!TIP]
> For scale beyond 10k+ saved items per user, migrate to a separate `SavedTrip` collection with compound index `{ userId: 1, journalId: 1 }` and use `$lookup` or a separate query.

---

## 7. Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB Atlas (free tier) |
| ODM | Mongoose |
| Auth | JWT (`jsonwebtoken`) + `bcryptjs` |
| File Upload | Multer (memory storage) → **Cloudinary** |
| Image CDN | **Cloudinary** (free tier: 25GB storage, 25GB bandwidth/mo) |
| Validation | `express-validator` |
| CORS | `cors` |
| Environment | `dotenv` |

### Cloudinary Setup

```javascript
// config/cloudinary.js
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

module.exports = cloudinary;
```

```javascript
// middleware/upload.js
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'vibecheck',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
    transformation: [{ width: 1200, quality: 'auto' }]
  }
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } }); // 5MB

module.exports = upload;
```

---

## 8. Server Folder Structure

```
server/
├── index.js                    # Express app, DB connect, route mounting
├── .env                        # Secrets
├── config/
│   ├── db.js                   # mongoose.connect()
│   └── cloudinary.js           # Cloudinary config
├── middleware/
│   ├── auth.js                 # JWT verify → req.user (required)
│   ├── optionalAuth.js         # JWT verify → req.user (optional, no fail)
│   └── upload.js               # Multer + Cloudinary storage
├── models/
│   ├── User.js
│   └── Journal.js
├── routes/
│   ├── auth.js
│   ├── journals.js
│   └── users.js
├── controllers/
│   ├── authController.js       # signup, login, getMe
│   ├── journalController.js    # CRUD, publish, myJournals
│   └── userController.js       # profile, saved trips
├── scripts/
│   └── cleanupOrphanImages.js  # Weekly cron: delete unreferenced Cloudinary assets
└── package.json
```

> [!NOTE]
> **No `/uploads` folder needed** — all images go to Cloudinary and are served via their CDN URLs.

---

## 9. Database Indexes Summary

| Collection | Index | Purpose |
|---|---|---|
| `journals` | `{ status: 1, shareWithCommunity: 1, publishedAt: -1 }` | Discovery Feed query + sort |
| `journals` | `{ author: 1, status: 1 }` | User's own journals (profile, drafts) |
| `journals` | `{ category: 1 }` | Category filter on feed |
| `journals` | `{ title: 'text', location: 'text', summary: 'text' }` | Search box |
| `users` | `{ email: 1 }` (unique) | Login lookups |

---

## 10. Implementation Phases

### Phase 1: Foundation
- [ ] Install: `mongoose`, `dotenv`, `bcryptjs`, `jsonwebtoken`, `multer`, `multer-storage-cloudinary`, `cloudinary`, `express-validator`
- [ ] Create `.env` with all secrets
- [ ] Create `config/db.js` and `config/cloudinary.js`
- [ ] Update `index.js` — DB connect, error handler, route mounting

### Phase 2: Auth
- [ ] `models/User.js` — schema with bcrypt pre-save hook, timestamps
- [ ] `middleware/auth.js` + `middleware/optionalAuth.js`
- [ ] `controllers/authController.js` — signup, login, getMe
- [ ] `routes/auth.js`
- [ ] **Frontend**: Update `AuthContext.jsx`, `Login.jsx`, `Signup.jsx`

### Phase 3: Journals CRUD + Drafts
- [ ] `models/Journal.js` — schema with indexes, pre-save hooks
- [ ] `middleware/upload.js` — Multer + Cloudinary
- [ ] `controllers/journalController.js`:
  - `getPublicJournals` — trimmed cards, isSaved via Set
  - `getMyJournals` — filter by `?status=`
  - `getJournalById` — full detail
  - `createJournal` — draft or published, image upload
  - `updateJournal` — edit / auto-save
  - `publishJournal` — draft → published
  - `deleteJournal` — delete own (+ delete Cloudinary images)
- [ ] `routes/journals.js`
- [ ] **Frontend**: Update `JournalGrid.jsx`, `CreateStory.jsx`, `PublishedJournal.jsx`
- [ ] **Frontend**: Rename `wins`→`greenFlags`, `lessons`→`redFlags`

### Phase 4: User Profile + Saved Trips
- [ ] `controllers/userController.js`:
  - `getProfile` / `getMyProfile` — conditional `totalDrafts`
  - `updateProfile` — name/bio/avatar upload
  - `saveJournal` / `unsaveJournal` / `getSavedJournals`
- [ ] `routes/users.js`
- [ ] **Frontend**: Update `ProfileSidebar.jsx`, `Travelogue.jsx`, save button

### Phase 5: Polish
- [ ] Input validation with `express-validator` on all routes
- [ ] Global error handling middleware
- [ ] Pagination on journal lists
- [ ] Seed script with mock data
- [ ] E2E testing

---

## 11. Environment Variables

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/vibecheck?retryWrites=true&w=majority
JWT_SECRET=vibecheck_super_secret_key_change_in_production
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## 12. Frontend Integration Changes

| File | What Changes |
|---|---|
| **`vite.config.js`** | Add proxy: `'/api' → 'http://localhost:5000'` |
| **`AuthContext.jsx`** | Replace localStorage mock → `fetch /api/auth/*` + JWT storage |
| **`Login.jsx`** | `POST /api/auth/login` |
| **`Signup.jsx`** | `POST /api/auth/signup` |
| **`JournalGrid.jsx`** | `fetch /api/journals` — use `totalBudget` instead of `budget` string |
| **`CreateStory.jsx`** | Auto-save → `PUT /api/journals/:id`, Publish → `PUT /:id/publish` |
| **`PublishedJournal.jsx`** | `fetch /api/journals/:id` + use `greenFlags`/`redFlags` |
| **`Travelogue.jsx`** | `fetch /api/journals/me?status=published` |
| **`ProfileSidebar.jsx`** | `fetch /api/users/me/profile` for stats |
| **`mockData.js`** | Rename `wins`→`greenFlags`, `lessons`→`redFlags` |

---

## 13. Key Design Notes

> [!IMPORTANT]
> **Currency**: All `amount` fields store raw numbers. `totalBudget` is auto-computed via pre-save hook (resets to `0` if breakdown is empty). The server returns **both** `totalBudget: 24500` (raw) and `budgetFormatted: "₹24,500"` (display-ready) via a Mongoose virtual. Frontend can use `budgetFormatted` directly — no formatting logic needed.

> [!IMPORTANT]
> **Image Uploads — Deferred Strategy**: Images are NOT uploaded to Cloudinary during form editing. The frontend holds files as local blob previews. Only on Save/Publish does the FormData with actual files go to the server. This prevents orphaned Cloudinary assets. A cleanup cron runs weekly as a safety net (see §5.1).

> [!IMPORTANT]
> **Timestamps**: Both schemas use Mongoose's built-in `{ timestamps: true }` option — no manual `createdAt`/`updatedAt` management needed.

> [!IMPORTANT]
> **Field Renames**: `wins` → `greenFlags`, `lessons` → `redFlags` — matches the "Green Flags / Red Flags" UI terminology used on the Published Journal page.

> [!WARNING]
> **Image Migration**: Existing localStorage base64 images won't migrate. New journals upload to Cloudinary. Delete Cloudinary assets when a journal is deleted (`cloudinary.uploader.destroy(publicId)`).

> [!TIP]
> **Gradual Deployment**: Each phase works independently. The frontend can fallback to mock data until each API endpoint is live.
