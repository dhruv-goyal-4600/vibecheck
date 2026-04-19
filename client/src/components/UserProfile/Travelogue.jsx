import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";

const mockEntries = [
  {
    id: 1,
    date: "May 2024",
    icon: "auto_stories",
    iconBg: "bg-secondary",
    dateColor: "text-secondary",
    borderColor: "border-primary",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARhGGOgR5tNsPm-s3ErpC7ueieqyxO2DVdX5FacyiJB3VvPlIRBQxsbqGeHLbpeuexhnw7PEZV5rCBi77Y5OzJS3rdvMD2XBbxcnIzIlG5Cdz4ff5venkYEbbqMWQWkJGLU_qamtyOrQ8wJxwfyZi1ktYsTxrrOLLICvgh7oaZO7EVzTQAn8oidXrOTR0r5B9COE_Az24XXDk3LkvIB9aXYzN4xu5JHnmaHpUM78XzPajlLOZ9xUQeByO_FtC4l9n-f7EKWtDP4f0",
    flags: ["🇮🇹", "🇪🇺"],
    title: "Whispers of the Grand Canal",
    description: "The sunrise over Venice felt different this time—less like a postcard and more like a secret shared between the fog and the water. I watched as the first gondoliers began their rhythmic dance against the ancient stone walls, awakening a city that seems to live in a perpetual dream state. The air tasted of salt and history, a combination that stays with you long after the train pulls out of Santa Lucia.",
    location: "Sestiere San Marco"
  },
  {
    id: 2,
    date: "Jan 2024",
    icon: "history_edu",
    iconBg: "bg-outline",
    dateColor: "text-outline",
    borderColor: "border-secondary",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDPEM4iPAkMHaNwKS2HSsaAUSZXNeuDKybxWIIH7ylsvv2ynwxYcGOZ_L_kSm5D1lN56w40fma6ZWqrmiey5XHnwqh4bBHBCG4siJJtRPORD437ID_HICEUWCHIBm2sKGUP8pfQ_2EfErGAzgNTm3L-QFk4hgiOIjufv4nxJhS_4V_hxkyktBn4haRqIfiONbuXAp5o6aWekKrbXH4EGAjtu1429vzL438ebyEyser8LHQpnaSHAdNcxHYFg3Ik3KUxMgiC1t--yYo",
    flags: ["🇯🇵", "⛩️"],
    title: "Morning in Arashiyama",
    description: "Silence has its own texture in Kyoto. It feels like aged silk, soft but with a perceptible grain. The bamboo grove was empty at 5 AM, just as I'd hoped. The way the light filters through the towering stalks creates an ethereal green catedral that demands reverence.",
    location: "Ukyo-ku, Kyoto"
  }
];

const JournalEntry = ({ entry }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this journal? This action cannot be undone.")) {
      setIsDeleted(true);
    }
    setMenuOpen(false);
  };

  const toggleHide = () => {
    setIsHidden(!isHidden);
    setMenuOpen(false);
  };

  if (isDeleted) return null;

  return (
    <div className="relative pl-12">
      <div className={`absolute left-0 top-0 w-10 h-10 ${entry.iconBg} rounded-full flex items-center justify-center -translate-x-1/2 border-4 border-background z-10`}>
        <span className="material-symbols-outlined text-white text-xl">{entry.icon}</span>
      </div>
      
      <div className="mb-4 flex gap-3 items-center">
        <span className={`font-label uppercase tracking-widest text-xs ${entry.dateColor} font-bold`}>{entry.date}</span>
        {isHidden && (
          <span className="bg-surface-dim text-on-surface-variant font-label text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded shadow-sm border border-outline-variant/30">
            Hidden from Community
          </span>
        )}
      </div>

      <article 
        onClick={() => navigate('/journal', { state: { journal: { ...entry, image: entry.image, title: entry.title, summary: entry.description, location: entry.location } } })}
        className={`bg-surface-container-lowest p-8 rounded-xl shadow-md border-t-4 ${entry.borderColor} group hover:shadow-xl hover:bg-surface-container-low hover:border-t-8 transition-all cursor-pointer relative ${isHidden ? 'opacity-80 saturate-50' : ''}`}
      >
        
        {isHidden && (
            <div className="absolute top-4 right-4 bg-surface/50 backdrop-blur-sm px-3 py-1 rounded-full z-10 pointer-events-none flex items-center gap-2 border border-outline-variant/30">
                <span className="material-symbols-outlined text-[14px] text-on-surface-variant">visibility_off</span>
                <span className="font-label text-[8px] uppercase tracking-[0.2em] text-on-surface-variant font-bold">Private Mode</span>
            </div>
        )}

        <div className="flex flex-col gap-8">
          <div className="w-full overflow-hidden rounded-lg">
            <img alt={entry.title} className="w-full h-[500px] object-cover saturate-[0.82] sepia-[0.05] transition-transform duration-700 group-hover:scale-105" src={entry.image}/>
          </div>
          
          <div className="max-w-3xl">
            <div className="flex gap-2 mb-4">
              {entry.flags.map((flag, idx) => <span key={idx} className="text-2xl">{flag}</span>)}
            </div>
            
            <h4 className="font-headline italic text-5xl text-on-surface mb-6 leading-tight">{entry.title}</h4>
            <p className="text-lg text-outline leading-relaxed mb-8">{entry.description}</p>
            
            <div className="pt-6 border-t border-dashed border-surface-variant flex justify-between items-center">
              <div className="flex gap-6">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">location_on</span>
                  <span className="font-label text-xs uppercase tracking-widest text-outline">{entry.location}</span>
                </div>
              </div>
              
              <div className="relative" ref={menuRef}>
                <button 
                  onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }} 
                  className={`p-2 hover:bg-surface-variant/50 rounded-full transition-colors ${menuOpen ? 'bg-surface-variant' : ''}`}
                >
                  <span className="material-symbols-outlined text-outline">more_vert</span>
                </button>

                {/* Dots Dropdown */}
                <div className={`absolute right-0 top-[calc(100%+8px)] w-56 bg-surface-container-lowest backdrop-blur-xl border border-outline-variant/30 rounded-xl shadow-xl p-1.5 transition-all z-[100] origin-top-right ${menuOpen ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible'}`}>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setMenuOpen(false); alert('Edit flow triggered!'); }}
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-variant/50 text-on-surface-variant transition-colors font-label font-bold text-xs"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span>
                    Edit Journal
                  </button>
                  
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleHide(); }}
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg hover:bg-surface-variant/50 text-on-surface-variant transition-colors font-label font-bold text-xs"
                  >
                    <span className="material-symbols-outlined text-[18px]">{isHidden ? 'visibility' : 'visibility_off'}</span>
                    {isHidden ? 'Show to Community' : 'Hide from Community'}
                  </button>
                  
                  <div className="h-px w-full bg-outline-variant/20 my-1"></div>
                  
                  <Dialog.Root>
                    <Dialog.Trigger asChild>
                      <button 
                        onClick={(e) => { e.stopPropagation(); }}
                        className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-lg hover:bg-error-container/50 text-error transition-colors font-label font-bold text-xs"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                        Delete Journal
                      </button>
                    </Dialog.Trigger>
                    <Portal>
                      <Dialog.Backdrop className="data-[state=open]:animate-backdrop-in data-[state=closed]:animate-backdrop-out fixed inset-0 z-[150] bg-black/50 backdrop-blur-sm" />
                      <Dialog.Positioner className="fixed inset-0 z-[150] flex items-center justify-center p-4">
                        <Dialog.Content className="data-[state=open]:animate-dialog-in data-[state=closed]:animate-dialog-out relative w-full max-w-md rounded-2xl bg-surface p-6 shadow-2xl border border-outline-variant/30 font-body">
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Dialog.Title className="font-headline italic text-3xl text-error">
                                Are you sure?
                              </Dialog.Title>
                              <Dialog.Description className="text-sm text-outline leading-relaxed">
                                This will permanently delete your journal from your visual passport and the discovery feed. This action cannot be undone.
                              </Dialog.Description>
                            </div>
                            <div className="flex gap-3 justify-end pt-4">
                              <Dialog.CloseTrigger asChild>
                                <button className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest border border-outline-variant/50 bg-transparent text-on-surface hover:bg-surface-variant/50 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center">
                                  Cancel
                                </button>
                              </Dialog.CloseTrigger>
                              <Dialog.CloseTrigger asChild>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setIsDeleted(true); setMenuOpen(false); }}
                                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-widest bg-error text-on-error hover:bg-[#93000a] rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center shadow-md">
                                  Delete
                                </button>
                              </Dialog.CloseTrigger>
                            </div>
                          </div>
                        </Dialog.Content>
                      </Dialog.Positioner>
                    </Portal>
                  </Dialog.Root>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

const Travelogue = () => {
  return (
    <section className="flex-1 order-1 lg:order-2">
      <header className="w-full mb-12">
        <h2 className="font-headline italic text-5xl text-primary">The Travelogue</h2>
        <p className="font-body text-outline mt-2 text-lg">Personal narratives and field notes from the road.</p>
      </header>
      
      <div className="relative timeline-line flex flex-col gap-16 pb-20">
        {mockEntries.map(entry => (
          <JournalEntry key={entry.id} entry={entry} />
        ))}
      </div>
    </section>
  );
};

export default Travelogue;
