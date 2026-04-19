import React from 'react';

const ProfileSidebar = () => {
  return (
    <aside className="lg:w-80 w-full lg:sticky lg:top-12 flex flex-col gap-6 order-2 lg:order-1">
      <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/50">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-secondary p-0.5 shrink-0">
            <img alt="portrait of a woman" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwFi5KdhMDYTmQXBked8TGOYd_H3rJ_yKGu9fTvAMbYkhP-lZkXXZz7sNJHGJC9XebcFiXIVmAl47_L1bRXBoPC53i3cyPUFgcBoHNQQeK0MbDcHMsblLJmwRcciPW9OcxI7wmJTBinXjbPX2UteHvJHp8qAN_N2nQDNaFVMgk_nsXNkTtHHfygQo0c0fdhLOq13sZmf0cvHgybPrfXuFEoqIZ5ScB_ivTna9wxwQoJjFAdE4nHtagVIo3YHZPVOQweD0Wtz5_vh4"/>
          </div>
          <div>
            <h1 className="font-cormorant italic text-2xl text-on-surface leading-tight">Elena Thorne</h1>
            <p className="font-label uppercase tracking-widest text-[9px] text-outline">Since Oct 2021</p>
          </div>
        </div>
        <h3 className="font-label uppercase tracking-widest text-[10px] text-outline mb-4 border-b border-dashed border-outline/20 pb-2">Voyage Overview</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="block font-headline italic text-2xl text-primary leading-none">14</span>
            <span className="font-label uppercase tracking-widest text-[8px] text-outline">PLACES</span>
          </div>
          <div>
            <span className="block font-headline italic text-2xl text-primary leading-none">38</span>
            <span className="font-label uppercase tracking-widest text-[8px] text-outline">Stories</span>
          </div>
        </div>
      </div>
      
      <div className="bg-surface-container-high rounded-xl overflow-hidden border border-outline-variant shadow-sm">
        <div className="p-4 border-b border-dashed border-outline-variant">
          <h3 className="font-label uppercase tracking-widest text-[10px] text-outline">Live Path Navigator</h3>
        </div>
        <div className="h-64 relative">
          <img alt="minimalist vintage world map" className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgOmLWWOXk69DWE1iPz58vhI4FcW0cdWnj2GQd1uzdKoeHHophm9PQKQuAOWygUmhyFO2IPFuxz6-FoNh0I21ADOlGJoJFZGzqKbi0bJDA4mdU_Au_MnpB-K3lAcGVIK5P0sxTMOrDxqhJCzuirnoGARxIuPsoUPbife6leDQXR7oDzSAeHnKw5qY5KbfUkMoQtMXZEqs4YkgHHHVCSOpm9L5IWq4Mw08XQ44P8HgI2iaXcVmttRQnJHkoHLXhqX1tDpp57KGOvCk"/>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="material-symbols-outlined text-[#ba1a1a] text-3xl animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
            <div className="parchment-card mt-1 px-3 py-1 rounded-sm shadow-sm border border-outline/20 transform rotate-1">
              <p className="font-headline italic text-[11px] text-[#173901] whitespace-nowrap">Arashiyama, Kyoto</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProfileSidebar;
