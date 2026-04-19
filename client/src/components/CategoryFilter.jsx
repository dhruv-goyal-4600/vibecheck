import React from 'react';

const CategoryFilter = ({ activeCategory, setActiveCategory }) => {
  const categories = [
    "All",
    "Budget Backpacker",
    "Solo Wander",
    "Luxury Escape",
    "Weekend Getaway",
    "Foodie Trail"
  ];

  return (
    <div className="flex gap-4 mb-20 flex-wrap justify-center">
      {categories.map((cat, index) => {
        const isActive = activeCategory === cat;
        return (
          <button 
            key={index}
            onClick={() => setActiveCategory(cat)}
            className={`
              px-5 py-2.5 rounded-lg text-sm uppercase tracking-widest font-bold transition-all
              ${isActive 
                ? 'bg-surface-container-lowest stamp-border text-primary ambient-shadow rotate-hover organic-rotate-left' 
                : 'bg-surface-container-low border-2 border-transparent hover:border-outline-variant text-on-surface-variant'
              }
            `}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
