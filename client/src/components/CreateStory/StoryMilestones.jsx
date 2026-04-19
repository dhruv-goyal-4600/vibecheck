import React from 'react';

const StoryMilestones = ({ formData, setFormData, sectionRef }) => {
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setFormData(prev => ({
            ...prev,
            photos: [
              ...prev.photos, 
              {
                id: Date.now().toString(),
                src: event.target.result,
                vibes: [],
                caption: '',
                details: ''
              }
            ]
          }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setFormData(prev => ({
            ...prev,
            photos: [
              ...prev.photos, 
              {
                id: Date.now().toString(),
                src: event.target.result,
                vibes: [],
                caption: '',
                details: ''
              }
            ]
          }));
        };
        reader.readAsDataURL(file);
      }
      e.target.value = null; // Reset input
    }
  };

  const updatePhoto = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
  };

  return (
          <section id="section-2" ref={sectionRef} className="space-y-10 scroll-mt-40">
            <div className="space-y-2">
              <h2 className="font-headline italic text-4xl text-primary">Stop by Stop</h2>
              <p className="font-body text-outline">Layer your memories across the digital strip.</p>
            </div>

            <label 
              className="w-full py-16 border-4 border-dashed border-primary-container rounded-xl bg-surface-container-low flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-surface-container-high transition-colors group block"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <input type="file" className="hidden" accept="image/*" onChange={handleFileSelect} />
              <span className="material-symbols-outlined text-5xl text-outline-variant group-hover:scale-110 transition-transform">add_photo_alternate</span>
              <div className="text-center pointer-events-none">
                <p className="font-headline italic text-xl">Drag & Drop or Click to upload</p>
                <p className="font-label text-[10px] uppercase tracking-widest text-outline">Maximum 12 photos per story</p>
              </div>
            </label>

            {formData.photos.length > 0 && (
              <div className="space-y-8">
                <div className="relative film-strip-border py-6 md:bg-on-background flex flex-col md:flex-row gap-8 overflow-x-auto min-h-[400px]">
                  <div className="sprocket-container absolute top-1 left-0 w-full hidden md:flex justify-around px-2 z-0">
                    {[...Array(8)].map((_, i) => <div key={i} className="sprocket"></div>)}
                  </div>
                  
                  {formData.photos.map((photo) => (
                    <div key={photo.id} className="flex-1 md:min-w-[340px] md:max-w-[400px] bg-surface-container-lowest p-4 flex flex-col gap-4 shadow-xl z-10 shrink-0 border border-outline/10">
                      <div className="aspect-[4/3] bg-surface-container-highest overflow-hidden relative group">
                        <img src={photo.src} className="w-full h-full object-cover film-filter transition-transform group-hover:scale-105" alt="Uploaded milestone" />
                        <button 
                           className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                           onClick={() => setFormData(prev => ({ ...prev, photos: prev.photos.filter(p => p.id !== photo.id) }))}
                        >
                           <span className="material-symbols-outlined text-sm">close</span>
                        </button>
                      </div>
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <label className="font-label text-[8px] uppercase tracking-widest text-secondary font-bold hover:text-primary transition-colors cursor-pointer" onClick={() => {
                            const newVibe = prompt("Add a milestone vibe tag:");
                            if(newVibe && newVibe.trim()) updatePhoto(photo.id, 'vibes', [...photo.vibes, newVibe.trim()]);
                          }}>+ ADD TAG</label>
                          <div className="flex flex-wrap gap-1.5">
                            {photo.vibes.map((v, i) => (
                               <span key={i} className="px-2 py-0.5 bg-surface-container-high text-outline rounded-full text-[9px] font-bold font-label uppercase tracking-wider">{v}</span>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="font-label text-[8px] uppercase tracking-widest text-outline font-bold">Caption</label>
                          <input 
                             className="w-full bg-transparent border-b border-outline-variant p-0 pb-1 text-sm italic font-headline focus:ring-0 focus:border-primary transition-colors" 
                             placeholder="Title/Headline..." 
                             value={photo.caption}
                             onChange={(e) => updatePhoto(photo.id, 'caption', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="font-label text-[8px] uppercase tracking-widest text-outline font-bold">Details</label>
                          <textarea 
                             className="w-full bg-transparent border border-outline-variant rounded p-2 text-sm font-body focus:ring-1 focus:ring-primary focus:border-primary transition-colors min-h-[80px]" 
                             placeholder="Tell us the story behind this moment..."
                             value={photo.details || ''}
                             onChange={(e) => updatePhoto(photo.id, 'details', e.target.value)}
                          ></textarea>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="sprocket-container absolute bottom-1 left-0 w-full hidden md:flex justify-around px-2 z-0">
                    {[...Array(8)].map((_, i) => <div key={i} className="sprocket"></div>)}
                  </div>
                </div>
              </div>
            )}
          </section>
  );
};

export default StoryMilestones;
