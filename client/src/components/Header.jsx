import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { isLoggedIn, currentUser, logout, login } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-[100] flex justify-center pointer-events-none">
      <div className="w-full max-w-[1200px] pointer-events-auto glass-grain rounded-b-[2rem] shadow-2xl flex items-center justify-between px-10 py-3 border-x border-b border-surface-dim/30 bg-surface/95 backdrop-blur-xl group/header relative">
        
        {/* Logo Section */}
        <div className="flex-1">
          <NavLink to="/" className="font-headline text-2xl font-bold italic text-on-surface hover:text-primary transition-colors">
            VibeCheck
          </NavLink>
        </div>

        {/* Navigation Section */}
        <nav className="flex items-center gap-10">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `text-[10px] font-bold tracking-[0.25em] uppercase transition-all hover:text-primary ${isActive ? 'text-primary border-b-2 border-primary/50' : 'text-on-surface-variant'}`
            }
          >
            Explore
          </NavLink>
          <NavLink 
            to="/create" 
            className={({ isActive }) => 
              `text-[10px] font-bold tracking-[0.25em] uppercase transition-all hover:text-primary ${isActive ? 'text-primary border-b-2 border-primary/50' : 'text-on-surface-variant'}`
            }
          >
            Create
          </NavLink>
        </nav>

        {/* Profile Section */}
        <div className="flex-1 flex justify-end items-center gap-4 relative">
          {isLoggedIn ? (
            <div className="relative static lg:relative" ref={menuRef}>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`group relative flex items-center gap-2 rounded-full ring-2 ring-offset-2 ring-offset-surface transition-all ${isMenuOpen ? 'ring-primary' : 'ring-transparent hover:ring-primary/50'}`}
              >
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary shadow-sm group-hover:scale-105 transition-transform">
                  <img src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} alt="User" className="w-full h-full object-cover" />
                </div>
              </button>

              {/* Dropdown Menu */}
              <div 
                className={`absolute right-0 top-[calc(100%+16px)] w-60 bg-surface-container-lowest backdrop-blur-xl border-2 border-outline-variant/30 rounded-2xl shadow-2xl p-2 flex flex-col gap-1 transition-all origin-top-right z-50 ${isMenuOpen ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible'}`}
              >
                
                {/* User Info Header */}
                <div className="px-4 py-3 border-b border-outline-variant/20 mb-2 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-outline-variant/50 shrink-0 shadow-sm">
                    <img src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} alt="User" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-cormorant italic text-xl text-on-surface font-bold truncate">{currentUser?.name}</p>
                    <p className="font-label text-[10px] tracking-widest uppercase text-outline truncate mt-0.5">Explorer</p>
                  </div>
                </div>

                <div className="px-1 py-1 flex flex-col gap-1">
                    <button 
                    onClick={() => { navigate('/profile'); setIsMenuOpen(false); }} 
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-variant/50 text-on-surface-variant hover:text-primary transition-all font-label font-bold text-[11px] uppercase tracking-[0.15em]"
                    >
                    <span className="material-symbols-outlined text-[18px]">person</span>
                    My Profile
                    </button>
                    
                    <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-variant/50 text-on-surface-variant hover:text-primary transition-all font-label font-bold text-[11px] uppercase tracking-[0.15em]"
                    >
                    <span className="material-symbols-outlined text-[18px]">edit_document</span>
                    Drafts
                    </button>
                    
                    <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-variant/50 text-on-surface-variant hover:text-primary transition-all font-label font-bold text-[11px] uppercase tracking-[0.15em]"
                    >
                    <span className="material-symbols-outlined text-[18px]">bookmark</span>
                    Saved
                    </button>
                    
                    <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-surface-variant/50 text-on-surface-variant hover:text-primary transition-all font-label font-bold text-[11px] uppercase tracking-[0.15em]"
                    >
                    <span className="material-symbols-outlined text-[18px]">settings</span>
                    Profile Settings
                    </button>
                </div>

                <div className="h-px w-full bg-outline-variant/30 my-1"></div>
                
                <div className="px-1 pb-1">
                    <button 
                    onClick={() => { logout(); setIsMenuOpen(false); navigate('/'); }} 
                    className="flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#ba1a1a]/10 text-[#ba1a1a] transition-all font-label font-bold text-[11px] uppercase tracking-[0.15em] group"
                    >
                    <span className="material-symbols-outlined text-[18px] group-hover:block transition-transform">logout</span>
                    Logout
                    </button>
                </div>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label font-bold text-[10px] tracking-[0.2em] uppercase hover:bg-primary-container hover:text-on-primary-container transition-all shadow-md flex items-center gap-2 group"
            >
              <span>Sign In</span>
              <span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
