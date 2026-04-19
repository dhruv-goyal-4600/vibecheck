import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { journals as mockJournals } from '../data/mockData';

const JournalCard = ({ journal }) => {
  const navigate = useNavigate();

  if (journal.isCreative) {
    return (
      <article 
        onClick={() => navigate('/create')}
        className="masonry-item bg-[#e8e4d9] rounded-xl overflow-hidden ambient-shadow flex flex-col group relative border border-outline-variant/20 hover:scale-[1.01] hover:shadow-2xl transition-all duration-300 cursor-pointer"
      >
        <div className="p-12 flex flex-col items-center justify-center text-center gap-6 min-h-[400px]">
          <div className="w-16 h-16 bg-[#8c4f11] rounded-lg flex items-center justify-center shadow-lg transition-transform duration-500 -rotate-3 group-hover:rotate-0">
            <span className="material-symbols-outlined text-white text-3xl">book_4</span>
          </div>
          <div className="space-y-4">
            <h3 className="font-headline text-4xl italic font-bold text-[#2e1500] leading-tight">{journal.title}</h3>
            <p className="text-[#6d3900] font-body text-base leading-relaxed max-w-[240px] mx-auto">
              {journal.summary}
            </p>
          </div>
          <button className="mt-4 border-b-2 border-[#8c4f11] text-[#8c4f11] font-bold tracking-[0.2em] text-xs uppercase pb-1 hover:text-[#2e1500] hover:border-[#2e1500] transition-colors">
            CREATE ENTRY
          </button>
        </div>
        <div className="absolute top-4 right-4 opacity-10">
          <span className="material-symbols-outlined text-6xl">edit_note</span>
        </div>
      </article>
    );
  }

  const rotationClass = journal.rotate === 'left' ? '-rotate-[1.5deg]' : 'rotate-[1deg]';

  // Compute total budget from breakdown if available, otherwise use the budget field
  const displayBudget = journal.budgetBreakdown
    ? `₹${journal.budgetBreakdown.reduce((sum, item) => sum + (Number(item.amount) || 0), 0).toLocaleString('en-IN')}`
    : journal.budget;

  return (
    <article 
      onClick={() => navigate('/journal', { state: { journal } })}
      className="masonry-item bg-surface-container-low rounded-xl overflow-hidden ambient-shadow flex flex-col group relative hover:shadow-xl transition-shadow duration-300 cursor-pointer"
    >
      <div className="p-4 pb-0 relative">
        <div className={`aspect-[3/4] overflow-hidden rounded-lg transition-transform duration-500 group-hover:rotate-0 ${rotationClass}`}>
          <img alt={journal.title} className="w-full h-full object-cover film-filter transition-transform duration-500 group-hover:scale-105" src={journal.image} />
        </div>
        <div className="absolute top-8 left-8 flex flex-col gap-2">
          <span className="bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded text-[10px] uppercase tracking-[0.1em] font-bold text-on-surface border border-outline-variant/30">
            {journal.location}
          </span>
          <span className="bg-surface-container-lowest px-3 py-1.5 rounded text-[10px] uppercase tracking-[0.1em] font-bold text-secondary stamp-border self-start">
            {displayBudget}
          </span>
        </div>
      </div>
      <div className="p-8 flex flex-col gap-3 relative z-10 bg-surface-container-low">
        <h3 className="font-headline text-3xl italic font-semibold leading-tight text-on-surface">{journal.title}</h3>
        <p className="text-on-surface-variant font-body text-sm leading-relaxed line-clamp-3">{journal.summary}</p>
      </div>
    </article>
  );
};

const JournalGrid = ({ searchQuery, activeCategory }) => {
  const [journals, setJournals] = useState(mockJournals);

  useEffect(() => {
    const published = JSON.parse(localStorage.getItem('publishedJournals') || '[]');
    // Insert user-published journals before the creative card (last mock item)
    const creative = mockJournals.find(j => j.isCreative);
    const nonCreative = mockJournals.filter(j => !j.isCreative);
    setJournals([...nonCreative, ...published, ...(creative ? [creative] : [])]);
  }, []);

  const filteredJournals = journals.filter(journal => {
    const matchesSearch = !searchQuery || 
      journal.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      journal.location.toLowerCase().includes(searchQuery.toLowerCase()) || 
      journal.summary.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesCategory = activeCategory === 'All' || journal.category === activeCategory || journal.isCreative;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="px-10 masonry-grid">
      {filteredJournals.length > 0 ? (
        filteredJournals.map((journal) => (
          <JournalCard key={journal.id} journal={journal} />
        ))
      ) : (
        <div className="w-full text-center py-32 text-on-surface-variant col-span-full border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center">
           <span className="material-symbols-outlined text-6xl mb-4 opacity-50">search_off</span>
           <h3 className="font-headline text-3xl italic mb-2">No stories found</h3>
           <p className="font-body text-sm">Try adjusting your search or category filter to discover new narratives.</p>
        </div>
      )}
    </section>
  );
};

export default JournalGrid;
