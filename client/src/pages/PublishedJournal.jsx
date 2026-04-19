import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PublishedJournal = () => {
  const location = useLocation();
  const journal = location.state?.journal;

  const displayTitle = journal?.title || 'Oaxaca: A Mezcal & Mole Pilgrimage';
  const displayImage = journal?.image || "https://lh3.googleusercontent.com/aida-public/AB6AXuA8Ee2AVcWwhYtqhdoFiXI8fyQfEkyOm3axqvfn8liaMhI5c0cik31yL9oG9EiE9qkHy7MHAibjFa7S-1lNPvj7u_G5LI1LZYOxtjSfliB0pjTbcv3lCtbdb1oEZNssinDRGhFtH2cz7i4iTPfj88OE0_UI_GpchxF6511x60KjnqpH4p3MczkaXCg-3J0dXtYo2Y5khdSHayr32YuwBfKbhqSKYvCBybZUsozCWHro6lDLZ-5dNJPj1paCidYdP_JQpF8ATfsScN4";
  const displaySummary = journal?.summary || "Touching down in Oaxaca felt like breathing in history. The scent of roasted chilies and damp earth is permanent. We started at a palenque where the smoke was so thick you could taste the agave before the first sip.";
  const displayId = journal?.id ? `journal-${journal.id}` : 'journal-024';

  // Budget breakdown: use journal data or fallback to defaults
  const budgetBreakdown = journal?.budgetBreakdown || [
    { id: 1, category: 'Lodging', amount: 8200 },
    { id: 2, category: 'Street Food', amount: 2400 },
    { id: 3, category: 'Tastings', amount: 4500 },
    { id: 4, category: 'Transport', amount: 3300 }
  ];
  const computedTotal = budgetBreakdown.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const displayBudget = journal?.budget || `₹${computedTotal.toLocaleString('en-IN')}`;

  const [isSaved, setIsSaved] = useState(false);

  const toggleSave = () => {
    setIsSaved(!isSaved);
    if (!isSaved) {
      // Temporarily saving to localStorage until the backend API is ready
      const savedTrips = JSON.parse(localStorage.getItem('savedTrips') || '[]');
      if (!savedTrips.find(trip => trip.id === displayId)) {
        savedTrips.push({ id: displayId, title: displayTitle });
        localStorage.setItem('savedTrips', JSON.stringify(savedTrips));
      }
    } else {
      const savedTrips = JSON.parse(localStorage.getItem('savedTrips') || '[]');
      const filtered = savedTrips.filter(trip => trip.id !== displayId);
      localStorage.setItem('savedTrips', JSON.stringify(filtered));
    }
  };

  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-fixed min-h-screen flex flex-col relative">
      <Header />

      <main className="relative flex-grow">
        {/* Hero Section */}
        <section className="relative w-full h-[573px] overflow-hidden bg-outline-variant">
          <img 
            alt={displayTitle} 
            className="w-full h-full object-cover saturate-[0.82] sepia-[0.05]" 
            src={displayImage}
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end pb-16 px-6 md:px-12 max-w-7xl mx-auto w-full">
            <h1 className="font-cormorant italic font-semibold text-white text-[48px] md:text-[64px] leading-tight max-w-4xl shadow-sm drop-shadow-lg">
              {displayTitle}
            </h1>
          </div>
        </section>

        {/* Meta Strip */}
        <div className="bg-surface-container-low border-b-2 border-dashed border-outline-variant px-6 md:px-12 py-6 flex flex-wrap justify-between items-center max-w-7xl mx-auto w-full">
          <div className="flex flax-wrap items-center gap-8 md:gap-12">
            <div className="flex flex-col">
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">Date</span>
              <span className="font-headline italic font-semibold text-primary">OCT 12 — OCT 20</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">Duration</span>
              <span className="font-headline italic font-semibold text-primary">8 DAYS</span>
            </div>
            <div className="flex items-center space-x-4 pt-2">
              <span className="material-symbols-outlined text-outline">flight</span>
              <span className="material-symbols-outlined text-outline">directions_bus</span>
            </div>
          </div>
          <div className="flex flex-col items-end mt-6 md:mt-0">
            <span className="font-label text-[10px] uppercase tracking-widest text-outline">Budget Total</span>
            <span className="text-3xl font-headline italic font-bold text-secondary">{displayBudget}</span>
          </div>
        </div>

        {/* Content Layout */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row gap-16 relative z-10">
          
          {/* Main Column (Timeline) */}
          <div className="flex-1 max-w-[680px]">
            <div className="relative pl-8 md:pl-12 border-l-2 border-dashed border-secondary">
              
              {/* Milestone 1 */}
              <div className="mb-20 relative">
                <div className="absolute -left-[43px] md:-left-[61px] top-0 w-6 h-6 bg-secondary rounded-full border-4 border-surface"></div>
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant font-label text-[10px] tracking-widest rounded-full uppercase mb-3">
                    Chaotic Good
                  </span>
                  <h3 className="text-3xl font-cormorant italic font-semibold text-primary">The Arrival: Smoke & Soil</h3>
                </div>
                <div className="film-strip-edge inline-block rotate-1 mb-6">
                  <img 
                    alt="a traditional mezcal distillery with clay pots and roasting agave hearts in a rustic open-air shed" 
                    className="aspect-[3/4] w-64 object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-d9VgRSGUaVRVdrsXImTTxKKxOKKLnUqeEfr_9vZpDcx9dMKvDLrnbKdGgdEkX2pM9ZSt4Q2dbbS9gPZ7O3u662mnI2w_gLTZ1boNoAZfvLsKqFhgQDOPsupQKaA_EmFTgJFIkWEFR0hbbrhmzIgLT8nRC7ADWD5vNPVpjHUcyRUerT33vOw91iiL-16hHGbVnIAcLohLQLZqO5wFLQJlBhUHP_0GZ92ir39C_TqKFiLK084g70qvnnrJReKpftx5g3Zem0PFtJ8"
                  />
                </div>
                <p className="font-body text-lg leading-relaxed text-on-surface-variant">
                  {displaySummary}
                </p>
              </div>

              {/* Milestone 2 */}
              <div className="mb-20 relative">
                <div className="absolute -left-[43px] md:-left-[61px] top-0 w-6 h-6 bg-secondary rounded-full border-4 border-surface"></div>
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant font-label text-[10px] tracking-widest rounded-full uppercase mb-3">
                    Local Legend
                  </span>
                  <h3 className="text-3xl font-cormorant italic font-semibold text-primary">The Mole Masterclass</h3>
                </div>
                <div className="film-strip-edge inline-block -rotate-2 mb-6">
                  <img 
                    alt="close up of dark rich mole sauce being stirred in a large traditional earthenware pot by a local artisan" 
                    className="aspect-[3/4] w-64 object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD36jtOqb89m4yfuQvghOW3a4N6IeNHP9T2bXjl5MO4wMjyVSW8Zr9Kh8nWLpVcAOuaxtqt3hMJYTC2ljxUNgA7s3SWAN1ft8lA7Y0Sy0A4PcQYAayeisT5KWQaZj17CTRftUMnLPSbpULCWzyl6rPTMHKFA8rQJmz6awDdBdnVoP5cjaqQurJV0-cDaAljR1kG9TyXkXF883wp1-yxUoCVSvhqP1m8zpFiFQ9AWyZvpXiuMciV8ssSExD3BntB1TlErJdQQGNv6xc"
                  />
                </div>
                <p className="font-body text-lg leading-relaxed text-on-surface-variant">
                  Spent seven hours in a kitchen with Maria. 27 ingredients for a single sauce. It's not cooking; it's alchemy. The secret, she says, is the charred tortillas.
                </p>
              </div>

              {/* Flag Sections */}
              <div className="mt-24 space-y-8">
                
                {/* Green Flag */}
                <div className="bg-primary/5 rounded-xl p-8 border-l-8 border-primary-container">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-primary text-3xl">eco</span>
                    <h4 className="font-headline italic text-2xl text-primary">The Green Flags</h4>
                  </div>
                  <ul className="space-y-4 font-body text-on-surface-variant">
                    <li className="flex gap-3"><span className="text-primary-container">✦</span> Incredible walkability in the Jalatlaco neighborhood.</li>
                    <li className="flex gap-3"><span className="text-primary-container">✦</span> Locals are genuinely eager to share history if you ask nicely.</li>
                    <li className="flex gap-3"><span className="text-primary-container">✦</span> The public buses are a wild, fun, and ultra-cheap adventure.</li>
                  </ul>
                </div>

                {/* Red Flag */}
                <div className="bg-tertiary/5 rounded-xl p-8 border-l-8 border-tertiary-container border-2 border-tertiary/20">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-tertiary text-3xl">warning</span>
                    <h4 className="font-headline italic text-2xl text-tertiary">The Red Flags</h4>
                  </div>
                  <p className="font-body text-on-surface-variant mb-4 italic">Heed these notes or face the consequences...</p>
                  <ul className="space-y-4 font-body text-on-surface-variant">
                    <li className="flex gap-3"><span className="text-tertiary">✕</span> Do NOT drink the tap water, even for brushing teeth.</li>
                    <li className="flex gap-3"><span className="text-tertiary">✕</span> ATMs in the center often run out of cash by Friday afternoon.</li>
                    <li className="flex gap-3"><span className="text-tertiary">✕</span> Reservation-only mezcalerias are traps; stick to the open palenques.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full md:w-[320px]">
            <div className="sticky top-32">
              <div className="bg-surface-container-high rounded-xl p-6 mb-8 border-2 border-dashed border-outline shadow-sm relative">
                <h4 className="font-label text-[10px] tracking-widest uppercase text-outline mb-6">Budget Real Talk</h4>
                <table className="w-full text-sm font-body border-collapse">
                  <tbody>
                    {budgetBreakdown.map((item, index) => (
                      <tr key={item.id || index} className={index < budgetBreakdown.length - 1 ? 'border-b border-outline-variant' : ''}>
                        <td className="py-3 text-on-surface-variant">{item.category}</td>
                        <td className="py-3 text-right font-bold text-primary">₹{Number(item.amount).toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-6 pt-6 border-t-2 border-secondary/20">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary">TOTAL</span>
                    <span className="font-bold text-secondary text-2xl font-headline italic">{displayBudget}</span>
                  </div>
                </div>
              </div>
              
              {/* Interactive Save Button */}
              <button 
                onClick={toggleSave}
                className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 font-bold uppercase tracking-wide text-sm
                  ${isSaved 
                    ? 'bg-secondary text-on-secondary shadow-inner scale-95' 
                    : 'bg-primary-container text-on-primary shadow-lg shadow-primary-container/30 hover:-translate-y-1'
                  }`}
              >
                <span className="material-symbols-outlined font-light text-[20px]">
                  {isSaved ? 'check_circle' : 'bookmark'}
                </span>
                {isSaved ? 'TRIP SAVED' : 'SAVE TO TRIP'}
              </button>

              <div className="mt-12 text-center">
                <div className="relative overflow-hidden rounded-xl border-4 border-surface shadow-md">
                  <img 
                    alt="vintage style illustrated map of Mexico with highlight on Oaxaca region" 
                    className="w-full h-48 object-cover mb-4 grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpKW26Ak86B6T3rYChFXZkD6aXyn968n_K3HU_el6brb_-xAsUv67Z1-PhW5EN04AsRk-AchtEFICgFpAXK1zMiBt36ITSKMP_2_xB_gez_OxPtW2rP2p0YnKNmaYzIKCDlDaLQGg22emwWpT6LujvR09Y8Y0t-RIVKZMle9ohUv0GwZPE3ckdoNhI1KWNKhDUupbPZDmUbSDOkc_koOQgoYr-C-UVzuakdZRRGB7jsaVpzPCArHinbwMDsOyzEyWWao22seZg3PQ"
                  />
                </div>
                <div className="mt-6 inline-block px-4 py-1.5 border border-outline rounded-full bg-surface-container">
                  <span className="font-label text-[9px] tracking-[0.2em] uppercase text-outline">Journal Entry #024</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Paper Grain Overlay inherited from App.css global class */}
      <div className="grain-overlay opacity-[0.04]"></div>

      <Footer />
    </div>
  );
};

export default PublishedJournal;
