const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock Journals API
app.get('/api/journals', (req, res) => {
  const mockJournals = [
    {
        id: 1,
        title: "Chasing the Dragon's Breath in Sapa",
        location: "Vietnam",
        budget: "$$",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqZNvS0nXlHMrgtzy9DC_S0fZQTp0N9T2y_PUisc84M9NCYotOFDpqnH_X1crykq7LVi9-HQYgmaC_LopOQXBASRrgpNwqxc7coNr-S496wbfvnn23ed-BrNJSppM26HeNW1_4HWwHWkliANVxPBMgqzKXkR8hIg1CwJv1HbIekHG6Vxp0GaGYaxPLr8W7C205dUEf3R0Ly4561Dbee7-PbkGZ47NOFQ1loIK3otCYhB2u-1RzOneWHExKZaFNBTQtNmxMAJAEJCc",
        summary: "The morning fog here doesn't just sit; it breathes. Navigating the terraced rice fields feels like walking through a living, breathing watercolor painting...",
        rotate: "left"
    },
    // ... more would go here in a real app
  ];
  res.json(mockJournals);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
