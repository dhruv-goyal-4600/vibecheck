import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Modular Components
import StoryProgress from '../components/CreateStory/StoryProgress';
import StoryLogistics from '../components/CreateStory/StoryLogistics';
import StoryMilestones from '../components/CreateStory/StoryMilestones';
import StoryReflections from '../components/CreateStory/StoryReflections';

const CreateStory = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem('vibeCheckDraft');
    const defaultData = {
      destination: '',
      startDate: '',
      endDate: '',
      transport: ['Train'],
      budget: [
        { id: 1, category: 'Lodging', amount: 820 },
        { id: 2, category: 'Street Food', amount: 240 },
        { id: 3, category: 'Tastings', amount: 450 }
      ],
      initialVibe: 'Serene',
      coverImage: '',
      photos: [
        {
          id: 'mock-1',
          src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdOYK7QcARIO6cXu8P7EzMACRh8jxluJROdNuz-nfiIzBFi1GQWusMxagTakU57CV0zHMXcGBbaStm48OCdqJZp9c8O659FAchaqmU5i38f7_cmJfZCi5EaYQUlGZ1vlnBEH6hDaoi-1XT253ZF9nq-1vvRYRP02QOEXs5e5DHMxhlv0pb7htGnOAqp27nGEVaUGDONXBdCcqtNGAfaNz0nlvZzSZuLWWn2br9c6M6uLMR9_gS76gxO6knF1rYazmDWP5xBztcq5I",
          vibes: ['Hidden Gem', 'Slow Burn'],
          caption: "A quiet morning...",
          details: "The mist heavily settled by the river." 
        }
      ],
      wins: ['Incredible walkability in the Jalatlaco neighborhood.'],
      lessons: ['Peak tourist crowds at the main temple after 10 AM.'],
      finalEnergy: 'Ethereal',
      shareWithCommunity: true 
    };

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const fixedTransport = Array.isArray(parsed.transport) ? parsed.transport : (parsed.transport ? [parsed.transport] : []);
        return { 
          ...defaultData, 
          ...parsed, 
          transport: fixedTransport,
          photos: parsed.photos || defaultData.photos,
          shareWithCommunity: parsed.shareWithCommunity ?? defaultData.shareWithCommunity 
        };
      } catch (e) {
        return defaultData;
      }
    }
    return defaultData;
  });

  // Roadmap steps
  const [currentStep, setCurrentStep] = useState(1);
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (entry.target.id === 'section-1') setCurrentStep(1);
          if (entry.target.id === 'section-2') setCurrentStep(2);
          if (entry.target.id === 'section-3') setCurrentStep(3);
        }
      });
    }, { threshold: 0.5 });

    if (section1Ref.current) observer.observe(section1Ref.current);
    if (section2Ref.current) observer.observe(section2Ref.current);
    if (section3Ref.current) observer.observe(section3Ref.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    localStorage.setItem('vibeCheckDraft', JSON.stringify(formData));
  }, [formData]);
  
  const handlePublish = () => {
    const publishedJournals = JSON.parse(localStorage.getItem('publishedJournals') || '[]');
    
    const totalBudget = formData.budget.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    
    const newJournal = {
      id: Date.now(),
      title: formData.destination ? `Journey to ${formData.destination}` : 'Untitled Journey',
      location: formData.destination || 'Unknown',
      budget: `₹${totalBudget.toLocaleString('en-IN')}`,
      category: 'Solo Wander',
      image: formData.coverImage || '',
      summary: formData.wins?.[0] || 'A story waiting to be told...',
      rotate: Math.random() > 0.5 ? 'left' : 'right',
      startDate: formData.startDate,
      endDate: formData.endDate,
      transport: formData.transport,
      budgetBreakdown: formData.budget,
      initialVibe: formData.initialVibe,
      photos: formData.photos,
      wins: formData.wins,
      lessons: formData.lessons,
      finalEnergy: formData.finalEnergy,
    };
    
    publishedJournals.push(newJournal);
    localStorage.setItem('publishedJournals', JSON.stringify(publishedJournals));
    
    // Clear the draft
    localStorage.removeItem('vibeCheckDraft');
    
    navigate('/explore');
  };

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface selection:bg-secondary-fixed">
      <div className="paper-grain"></div>
      <Header />
      
      <main className="relative z-10 max-w-[760px] mx-auto pt-24 pb-16 px-6">
        
        {/* Progress Tracker */}
        <StoryProgress currentStep={currentStep} />

        <div className="space-y-16">
          {/* Section 1: Logistics */}
          <StoryLogistics 
            formData={formData} 
            setFormData={setFormData} 
            sectionRef={section1Ref} 
          />

          {/* Section 2: Milestones */}
          <StoryMilestones 
            formData={formData} 
            setFormData={setFormData} 
            sectionRef={section2Ref} 
          />

          {/* Section 3: Final Energy & Flags */}
          <StoryReflections 
            formData={formData} 
            setFormData={setFormData} 
            sectionRef={section3Ref} 
          />
        </div>

        {/* Footer Actions */}
        <div className="mt-32 p-8 bg-surface-container-low rounded-xl border-2 border-dashed border-outline flex flex-col md:flex-row justify-between items-center gap-8 shadow-inner">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setFormData(prev => ({ ...prev, shareWithCommunity: !prev.shareWithCommunity }))}
                className={`w-12 h-6 rounded-full relative flex items-center px-1 cursor-pointer transition-colors ${formData.shareWithCommunity ? 'bg-primary-container' : 'bg-surface-container-highest'}`}
                aria-label="Toggle Share with Community"
              >
                <div className={`w-4 h-4 rounded-full transition-transform ${formData.shareWithCommunity ? 'bg-primary translate-x-6' : 'bg-outline translate-x-0'}`}></div>
              </button>
              <span className={`font-label text-[10px] uppercase tracking-widest font-bold ${formData.shareWithCommunity ? 'text-primary' : 'text-outline'}`}>Share with Community</span>
            </div>
            <div className="h-6 w-px bg-outline-variant"></div>
            <button className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-primary transition-colors underline underline-offset-4 decoration-2">Save as Draft</button>
          </div>
          <button 
            onClick={handlePublish}
            className="ink-bleed text-on-primary px-12 py-4 rounded-md font-label uppercase tracking-widest text-xs font-bold shadow-xl hover:-rotate-1 transition-transform"
          >
            Publish Story
          </button>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CreateStory;
