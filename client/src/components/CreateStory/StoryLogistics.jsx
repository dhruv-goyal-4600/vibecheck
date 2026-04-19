import React from 'react';

const StoryLogistics = ({ formData, setFormData, sectionRef }) => {
  const calculateTotal = () => {
    return formData.budget.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  };

  const addExpenseRow = () => {
    setFormData(prev => ({
      ...prev,
      budget: [...prev.budget, { id: Date.now(), category: '', amount: '' }]
    }));
  };

  const updateBudget = (id, field, value) => {
    if (field === 'amount') {
      value = value.replace(/[^0-9]/g, '');
    }
    setFormData(prev => ({
      ...prev,
      budget: prev.budget.map(item => item.id === id ? { ...item, [field]: value } : item)
    }));
  };

  const toggleTransport = (mode) => {
    setFormData(prev => {
      const isSelected = prev.transport.includes(mode);
      if (isSelected) {
        return { ...prev, transport: prev.transport.filter(m => m !== mode) };
      } else {
        return { ...prev, transport: [...prev.transport, mode] };
      }
    });
  };

  return (
          <section id="section-1" ref={sectionRef} className="space-y-10 scroll-mt-40">
            <div className="space-y-2">
              <h2 className="font-headline italic text-4xl text-primary">Where did you go?</h2>
              <p className="font-body text-outline">Set the stage for your travel narrative.</p>
            </div>

            <div className="mb-10">
              <label className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold block mb-4">Journal Cover Image</label>
              <div className="flex items-center gap-6">
                <div className="relative group overflow-hidden rounded-xl bg-surface-container-highest border-2 border-dashed border-outline-variant hover:border-primary hover:bg-surface-container-high transition-all duration-300 cursor-pointer w-32 h-32 md:w-40 md:h-40 flex items-center justify-center shrink-0 shadow-sm">
                  {formData.coverImage ? (
                    <>
                      <img src={formData.coverImage} alt="Cover Preview" className="w-full h-full object-cover saturate-[0.8] group-hover:saturate-100 transition-all duration-500" />
                      <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-white text-2xl font-light">sync</span>
                        <span className="text-[8px] text-white uppercase font-bold tracking-[0.2em]">Change</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-outline-variant group-hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-3xl font-light">add_photo_alternate</span>
                      <span className="text-[9px] uppercase font-bold tracking-[0.1em]">Select Photo</span>
                    </div>
                  )}
                  <input 
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setFormData(prev => ({ ...prev, coverImage: reader.result }));
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  />
                </div>
                
                <div className="flex-1 max-w-xs space-y-3">
                  <div className="space-y-1">
                    <p className="font-headline italic text-lg text-primary leading-tight">Visual Passport</p>
                    <p className="font-body text-xs text-outline-variant leading-relaxed min-h-[3em]">
                      {formData.coverImage 
                        ? "This will be the header for your story. Pick an image that captures the soul of the journey."
                        : "No image selected. Upload a photo from your device to set as your journal's cinematic cover."
                      }
                    </p>
                  </div>
                  {formData.coverImage && (
                    <button 
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, coverImage: '' }))}
                      className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-error hover:text-[#93000a] transition-colors py-1 group"
                    >
                      <span className="material-symbols-outlined text-[14px] group-hover:rotate-90 transition-transform">close</span>
                      Remove Cover
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-1">
                <label className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold">Destination</label>
                <input 
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                  className="w-full bg-surface-container-highest border-b-2 border-outline-variant px-0 py-3 focus:border-primary focus:ring-0 text-lg font-headline italic placeholder:text-outline-variant transition-colors"
                  placeholder="e.g. Kyoto, Japan"
                />
              </div>
              <div className="space-y-1">
                <label className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold">Travel Date Range</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full bg-surface-container-highest border-b-2 border-outline-variant px-0 py-3 focus:border-primary focus:ring-0 text-base font-headline italic transition-colors"
                  />
                  <span className="text-outline-variant">to</span>
                  <input 
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                    className="w-full bg-surface-container-highest border-b-2 border-outline-variant px-0 py-3 focus:border-primary focus:ring-0 text-base font-headline italic transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold">Transport Mode</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {['Plane', 'Train', 'Bus', 'Car'].map(mode => (
                  <button 
                    key={mode}
                    onClick={() => toggleTransport(mode)}
                    className={`flex flex-col items-center gap-2 py-6 transition-all rounded-md ${
                      formData.transport.includes(mode)
                        ? 'bg-surface-container-lowest border-2 border-primary-container shadow-[0_0_10px_rgba(var(--color-primary-container),0.3)] -rotate-1 font-bold' 
                        : 'bg-surface-container-low border-2 border-dashed border-outline-variant hover:border-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-3xl">{mode === 'Plane' ? 'flight' : mode === 'Train' ? 'train' : mode === 'Bus' ? 'directions_bus' : 'directions_car'}</span>
                    <span className="font-label text-[10px] uppercase">{mode}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-surface-container-low/50 border-2 border-dashed border-outline-variant p-5 rounded-xl max-w-sm mx-auto">
              <h3 className="font-cormorant italic text-xl text-secondary mb-4 uppercase tracking-widest text-center">Budget Real Talk</h3>
              <div className="space-y-3">
                {formData.budget.map((item) => (
                  <div key={item.id} className="flex justify-between items-end border-b border-outline-variant pb-1.5 group">
                    <input 
                      className="font-cabinet font-medium text-outline text-xs uppercase tracking-wider bg-transparent border-none p-0 focus:ring-0 w-1/2"
                      value={item.category}
                      onChange={(e) => updateBudget(item.id, 'category', e.target.value)}
                      placeholder="Category"
                    />
                    <div className="flex items-center">
                      <span className="font-cabinet font-bold text-on-surface mr-1 text-sm">₹</span>
                      <input 
                        className="w-20 bg-transparent border-none text-right font-cabinet font-bold text-on-surface text-sm p-0 focus:ring-0"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={item.amount}
                        onChange={(e) => updateBudget(item.id, 'amount', e.target.value)}
                        placeholder="0"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={addExpenseRow}
                className="mt-4 flex items-center gap-1.5 mx-auto text-secondary hover:text-primary transition-colors py-1.5 px-3 border border-secondary/20 rounded-full bg-white/50 text-xs"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span className="font-label text-[9px] uppercase tracking-widest font-bold">Add Expense</span>
              </button>
              <div className="pt-4 mt-3 border-t-2 border-double border-outline-variant flex justify-between items-center">
                <span className="font-cabinet font-black text-primary text-sm uppercase tracking-[0.2em]">Total</span>
                <span className="font-cormorant italic text-2xl text-secondary font-bold">₹{calculateTotal().toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="space-y-4 text-center">
              <label className="font-label text-[10px] uppercase tracking-widest text-secondary font-bold block">Initial Vibe</label>
              <div className="flex flex-wrap gap-2 justify-center">
                {['Serene', 'Hectic', 'Magical', 'Spontaneous'].map(vibe => (
                  <span 
                    key={vibe}
                    onClick={() => setFormData(prev => ({ ...prev, initialVibe: vibe }))}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold font-label uppercase tracking-wider cursor-pointer transition-all ${
                      formData.initialVibe === vibe ? 'bg-secondary-fixed text-on-secondary-fixed shadow-sm' : 'bg-surface-container-high text-outline'
                    }`}
                  >
                    {vibe}
                  </span>
                ))}
              </div>
            </div>
          </section>
  );
};

export default StoryLogistics;
