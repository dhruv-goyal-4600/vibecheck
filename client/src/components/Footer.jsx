import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-surface-container-high border-t-2 border-dashed border-outline-variant/40 pt-16 pb-8 px-10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="flex flex-col gap-4">
          <h2 className="font-headline text-2xl font-bold italic text-primary">VibeCheck</h2>
          <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
            A digital archive for the modern traveler. Documenting the atmosphere, the textures, and the stories that define our journeys.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-body text-xs font-bold uppercase tracking-widest text-on-surface">Explore</h4>
          <ul className="flex flex-col gap-2">
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Popular Stories</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Staff Picks</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Destinations</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Trip Planner</a></li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-body text-xs font-bold uppercase tracking-widest text-on-surface">Community</h4>
          <ul className="flex flex-col gap-2">
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Join the Club</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Writer Guidelines</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Member Benefits</a></li>
            <li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Events</a></li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h4 className="font-body text-xs font-bold uppercase tracking-widest text-on-surface">Stay Inspired</h4>
          <div className="flex flex-col gap-3">
            <p className="text-on-surface-variant text-sm">Get field notes and hidden gems delivered weekly.</p>
            <div className="flex gap-2">
              <input className="bg-surface border-outline-variant rounded-lg px-4 py-2 text-sm focus:ring-primary focus:border-primary flex-1" placeholder="Email address" type="email" />
              <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity">Join</button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center border-t border-outline-variant/20 pt-8 gap-4">
        <p className="text-outline text-[10px] uppercase tracking-widest font-semibold">
          © 2024 VibeCheck Archive. All Rights Reserved.
        </p>
        <div className="flex gap-8">
          <a className="text-outline text-[10px] uppercase tracking-widest font-semibold hover:text-primary transition-colors" href="#">Privacy Policy</a>
          <a className="text-outline text-[10px] uppercase tracking-widest font-semibold hover:text-primary transition-colors" href="#">Terms of Service</a>
          <a className="text-outline text-[10px] uppercase tracking-widest font-semibold hover:text-primary transition-colors" href="#">Legal Info</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
