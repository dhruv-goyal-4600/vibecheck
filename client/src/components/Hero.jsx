import React from 'react';

const Hero = ({ searchQuery, setSearchQuery }) => {
  return (
    <section className="flex flex-col items-center justify-center px-10 mb-20">
      <h1 className="font-headline text-5xl md:text-6xl italic font-semibold text-primary mb-10 text-center">Where will your story unfold?</h1>
      <div className="w-full max-w-[640px] relative">
        <div className="flex w-full items-center h-16 bg-surface-container-highest rounded-full px-6 gap-4 border-b-[3px] border-surface-dim focus-within:border-primary transition-colors ambient-shadow">
          <span className="material-symbols-outlined text-on-surface-variant text-2xl">search</span>
          <input 
            className="w-full bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline text-lg font-body outline-none" 
            placeholder="Search destinations, moods, or budgets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
