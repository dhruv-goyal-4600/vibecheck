import React, { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import JournalGrid from '../components/JournalGrid';
import Footer from '../components/Footer';

const DiscoveryFeed = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <div className="min-h-screen bg-surface selection:bg-secondary-container selection:text-on-secondary-container">
      <Header />
      <main className="w-full max-w-[1440px] mx-auto pt-32 pb-20">
        <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <CategoryFilter activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <JournalGrid searchQuery={searchQuery} activeCategory={activeCategory} />
      </main>
      <Footer />
    </div>
  );
};

export default DiscoveryFeed;
