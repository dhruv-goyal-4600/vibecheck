import React from 'react';

const StoryProgress = ({ currentStep }) => {
  return (
        <div className="flex items-center justify-between mb-10 relative sticky top-20 z-20 bg-surface/80 backdrop-blur-md py-4 rounded-xl">
          <div className="absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-outline-variant -z-10"></div>
          
          <div className="flex flex-col items-center gap-3 cursor-pointer group" onClick={() => document.getElementById('section-1').scrollIntoView({ behavior: 'smooth' })}>
            <div className={`w-12 h-12 flex items-center justify-center font-headline italic text-xl transition-colors ${currentStep === 1 ? 'bg-primary-container text-on-primary stamp-border -rotate-2' : 'bg-surface-container-high text-on-surface-variant border-2 border-dashed border-outline-variant'}`}>1</div>
            <span className={`font-label text-[10px] uppercase tracking-widest ${currentStep === 1 ? 'font-bold' : 'text-outline'}`}>Logistics</span>
          </div>
          
          <div className="flex flex-col items-center gap-3 cursor-pointer group" onClick={() => document.getElementById('section-2').scrollIntoView({ behavior: 'smooth' })}>
             <div className={`w-12 h-12 flex items-center justify-center font-headline italic text-xl transition-colors ${currentStep === 2 ? 'bg-primary-container text-on-primary stamp-border rotate-2' : 'bg-surface-container-high text-on-surface-variant border-2 border-dashed border-outline-variant'}`}>2</div>
            <span className={`font-label text-[10px] uppercase tracking-widest ${currentStep === 2 ? 'font-bold' : 'text-outline'}`}>Milestones</span>
          </div>
          
          <div className="flex flex-col items-center gap-3 cursor-pointer group" onClick={() => document.getElementById('section-3').scrollIntoView({ behavior: 'smooth' })}>
             <div className={`w-12 h-12 flex items-center justify-center font-headline italic text-xl transition-colors ${currentStep === 3 ? 'bg-primary-container text-on-primary stamp-border -rotate-1' : 'bg-surface-container-high text-on-surface-variant border-2 border-dashed border-outline-variant'}`}>3</div>
            <span className={`font-label text-[10px] uppercase tracking-widest ${currentStep === 3 ? 'font-bold' : 'text-outline'}`}>Final Energy</span>
          </div>
        </div>
  );
};

export default StoryProgress;
