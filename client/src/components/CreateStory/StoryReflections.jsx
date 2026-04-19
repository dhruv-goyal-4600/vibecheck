import React, { useState } from 'react';

const StoryReflections = ({ formData, setFormData, sectionRef }) => {
  const [newWin, setNewWin] = useState('');
  const [newLesson, setNewLesson] = useState('');

  const addFlag = (type) => {
    if (type === 'wins' && newWin.trim()) {
      setFormData(prev => ({ ...prev, wins: [...prev.wins, newWin.trim()] }));
      setNewWin('');
    } else if (type === 'lessons' && newLesson.trim()) {
      setFormData(prev => ({ ...prev, lessons: [...prev.lessons, newLesson.trim()] }));
      setNewLesson('');
    }
  };

  const updateFlag = (type, index, value) => {
    setFormData(prev => {
      const newArray = [...prev[type]];
      newArray[index] = value;
      return { ...prev, [type]: newArray };
    });
  };

  const removeFlag = (type, index) => {
    setFormData(prev => {
      const newArray = prev[type].filter((_, i) => i !== index);
      return { ...prev, [type]: newArray };
    });
  };

  return (
          <section id="section-3" ref={sectionRef} className="space-y-10 scroll-mt-40">
            <div className="space-y-2 text-center">
              <h2 className="font-headline italic text-4xl text-primary">Flags & Final Energy</h2>
              <p className="font-body text-outline">Honest reflections on the journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Wins */}
              <div className="space-y-4 bg-green-50/50 p-6 rounded-xl border border-green-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-green-700">tour</span>
                  <label className="font-label text-[10px] uppercase tracking-widest font-bold text-green-800">Green Flags (The Wins)</label>
                </div>
                <ul className="space-y-3 mb-6">
                  {formData.wins.map((win, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-body text-green-900 animate-in fade-in transition-all group">
                      {/* Custom SVG Checkmark */}
                      <svg className="w-5 h-5 text-green-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      <input 
                         value={win} 
                         onChange={(e) => updateFlag('wins', i, e.target.value)} 
                         className="flex-1 bg-transparent border-b border-transparent hover:border-green-300 focus:border-green-500 focus:ring-0 px-1 py-0.5 -ml-1 transition-colors text-ellipsis focus:bg-white/30 rounded-sm" 
                      />
                      <button 
                         onClick={() => removeFlag('wins', i)}
                         className="opacity-0 group-hover:opacity-100 transition-opacity text-green-700 hover:text-green-900 shrink-0 mt-0.5 bg-white/50 hover:bg-white rounded p-0.5"
                         title="Remove flag"
                      >
                         <span className="material-symbols-outlined text-sm block">close</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <input 
                    value={newWin} 
                    onChange={(e) => setNewWin(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') addFlag('wins'); }}
                    className="flex-1 bg-white/70 border-b-2 border-green-200 focus:border-green-600 focus:ring-0 font-body text-sm rounded-md px-4 py-2 text-green-900 placeholder:text-green-700/50" 
                    placeholder="Add a win..." 
                  />
                  <button onClick={() => addFlag('wins')} className="bg-green-700 text-white p-2 rounded-md hover:bg-green-800 transition-colors flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>

              {/* Lessons */}
              <div className="space-y-4 bg-red-50/50 p-6 rounded-xl border border-red-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-red-700">flag</span>
                  <label className="font-label text-[10px] uppercase tracking-widest font-bold text-red-800">Red Flags (The Lessons)</label>
                </div>
                <ul className="space-y-3 mb-6">
                  {formData.lessons.map((lesson, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-body text-red-900 animate-in fade-in transition-all group">
                      {/* Custom SVG Warning/X */}
                      <svg className="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                      <input 
                         value={lesson} 
                         onChange={(e) => updateFlag('lessons', i, e.target.value)} 
                         className="flex-1 bg-transparent border-b border-transparent hover:border-red-300 focus:border-red-500 focus:ring-0 px-1 py-0.5 -ml-1 transition-colors text-ellipsis focus:bg-white/30 rounded-sm" 
                      />
                      <button 
                         onClick={() => removeFlag('lessons', i)}
                         className="opacity-0 group-hover:opacity-100 transition-opacity text-red-700 hover:text-red-900 shrink-0 mt-0.5 bg-white/50 hover:bg-white rounded p-0.5"
                         title="Remove flag"
                      >
                         <span className="material-symbols-outlined text-sm block">close</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <input 
                    value={newLesson}
                    onChange={(e) => setNewLesson(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') addFlag('lessons'); }}
                    className="flex-1 bg-white/70 border-b-2 border-red-200 focus:border-red-600 focus:ring-0 font-body text-sm rounded-md px-4 py-2 text-red-900 placeholder:text-red-700/50" 
                    placeholder="Add a lesson..." 
                  />
                  <button onClick={() => addFlag('lessons')} className="bg-red-700 text-white p-2 rounded-md hover:bg-red-800 transition-colors flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6 text-center">
              <label className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold block">The Trip's Final Energy</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {['Cozy', 'Ethereal', 'Rugged', 'Paced', 'Minimal'].map(energy => (
                  <button 
                    key={energy}
                    onClick={() => setFormData(prev => ({ ...prev, finalEnergy: energy }))}
                    className={`p-4 border rounded-xl flex flex-col items-center gap-3 transition-all ${
                      formData.finalEnergy === energy ? 'bg-secondary-fixed border-2 border-secondary rotate-2 shadow-sm' : 'bg-surface-container-low border-outline-variant hover:scale-105'
                    }`}
                  >
                    <span className="text-3xl">{energy === 'Cozy' ? '☕' : energy === 'Ethereal' ? '✨' : energy === 'Rugged' ? '⛰️' : energy === 'Paced' ? '🏙️' : '🐚'}</span>
                    <span className={`font-label text-[10px] uppercase ${formData.finalEnergy === energy ? 'font-bold text-secondary' : ''}`}>{energy}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
  );
};

export default StoryReflections;
