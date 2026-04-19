import React from 'react';

const VoyageNavigator = () => {
  return (
    <section className="mt-20 border-t-2 border-dashed border-outline/30 pt-16">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
        <div>
          <h2 className="font-headline italic text-5xl text-primary">Voyage Navigator</h2>
          <p className="font-body text-outline mt-2 text-xl">A cartographic log of every border crossed and every path taken.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 bg-surface-container p-3 rounded-lg border border-outline/20">
            <span className="material-symbols-outlined text-secondary">explore</span>
            <span className="font-label uppercase tracking-widest text-xs text-on-surface">Interactive Global Cartography</span>
          </div>
          <button className="bg-[#173901] text-white px-8 py-3 rounded-lg font-body font-bold uppercase tracking-widest text-xs hover:bg-[#2d5016] transition-colors shadow-lg flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">edit_location_alt</span>
            Update My Location
          </button>
        </div>
      </div>
      
      <div className="w-full h-[700px] bg-surface-container-low rounded-2xl relative overflow-hidden group shadow-inner border-2 border-surface-container-high">
        <img alt="minimalist vintage world map" className="w-full h-full object-cover grayscale opacity-30 mix-blend-multiply scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgOmLWWOXk69DWE1iPz58vhI4FcW0cdWnj2GQd1uzdKoeHHophm9PQKQuAOWygUmhyFO2IPFuxz6-FoNh0I21ADOlGJoJFZGzqKbi0bJDA4mdU_Au_MnpB-K3lAcGVIK5P0sxTMOrDxqhJCzuirnoGARxIuPsoUPbife6leDQXR7oDzSAeHnKw5qY5KbfUkMoQtMXZEqs4YkgHHHVCSOpm9L5IWq4Mw08XQ44P8HgI2iaXcVmttRQnJHkoHLXhqX1tDpp57KGOvCk"/>
        
        <div className="absolute top-[45%] left-[75%] flex flex-col items-center">
          <span className="material-symbols-outlined text-[#ba1a1a] text-5xl drop-shadow-md cursor-pointer" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
          <div className="parchment-card mt-2 px-4 py-2 rounded-sm shadow-md border border-outline/30 transform -rotate-1">
            <p className="font-headline italic text-base text-[#173901] whitespace-nowrap">Arashiyama, Kyoto</p>
          </div>
        </div>
        
        <div className="absolute top-1/4 left-1/3 group/pin cursor-pointer">
          <span className="material-symbols-outlined text-primary text-4xl drop-shadow-md" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-surface px-3 py-1 rounded shadow-lg border border-outline/20 opacity-0 group-hover/pin:opacity-100 transition-opacity whitespace-nowrap">
            <p className="font-headline italic text-sm text-primary">Venice, IT</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VoyageNavigator;
