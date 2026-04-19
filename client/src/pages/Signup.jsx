import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name') || 'New Explorer';
    
    // Simulate login
    login({ name, avatar: `https://ui-avatars.com/api/?name=${name.replace(' ', '+')}&background=173901&color=fff` });
    navigate('/');
  };

  const handleGoogleSignup = () => {
    // Simulate login
    login({ name: 'Alex Wanderer', avatar: 'https://ui-avatars.com/api/?name=Alex+Wanderer&background=173901&color=fff' });
    navigate('/');
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen relative overflow-hidden flex items-center justify-center p-4">
      {/* Decorative Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none grain-texture"></div>
      <div className="absolute inset-0 z-0 pointer-events-none vignette"></div>
      
      {/* Top Left Decoration */}
      <div className="absolute -top-12 -left-12 w-96 h-96 opacity-40 z-0 hidden lg:block">
        <div className="relative w-full h-full">
          <img alt="Vintage postage stamp collection" className="absolute top-20 left-10 w-32 h-32 object-cover rounded-sm shadow-md transform -rotate-12 sepia-[0.3]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOVTaO7t7mWfyU6hvvipVDA1Etie97dh2xUOUKa5ZmFIrrvhfOCZb9GPLROBy_PQCnHnLgbt4H-GOf0WRjqL_NKRV6vuqnYomi_f1IZtJTiFkIa2mFmfK5BJNIR_1iObA7QDecI5YMhQGZ-ZUFxtvu4k9vk9C0zkTfPUxaBcQR_LCXJi_hnd_CkbyOfBy4q8wi81N0xy_Chix0aa1zAcFaXQKuKDuDeRhWzrL7bqnLyvQnHVY8ETwri3cJmwnLQlLTJ4EeuUGn3Uo"/>
          <img alt="Vintage postage stamp collection" className="absolute top-10 left-32 w-24 h-24 object-cover rounded-sm shadow-md transform rotate-6 sepia-[0.4]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC74UkPZMqZkGsNZUV2W7OmMbBA5FO2rq7fxbi852piros4qbph47teBsdrZpRv16S_8i877B22uF6t-Syso8MDMnbXJT-CZTm99EGQqzSALfbynOMNoii4Mpnz19if0ATnsCo5Da-zACaRnHOmNDHUByRMnRAMreSqHqlFvzWC5Jl0a-pprSmsPiKxJl5UrAuLkQLr6gGpK2St12I-uono5Hk6DFKpR3hi-OmOk8sx_o1HjrydOAFWlSeRpggIFxLxThKj_AACsAI"/>
          <div className="absolute top-32 left-20 w-44 h-44 transform -rotate-3 shadow-lg sepia-[0.6] brightness-90 contrast-90">
            <img alt="Person relaxing at a rustic outdoor cafe" className="w-full h-full object-cover rounded-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnLurx_xMcsTkaAKnzJ6LxbZmfxO1kmSt8T966dmlcFMysLOFSbZHSZRVyPIRmRvKN5zLqRuVLE8WI31m5-QKhl6E5YnumkQS3HsvKH8zvWdfrFDelKnXoXgdEf8NrvXklCppZVhzuGXwpTpGDexr0Jb2qJWFJxbzSqX6ocjKRhP3Y6w4YF-Zzap7GHlil6nzHGHBy_hkMbnS5FyPvJfhfYFx0Fbn5IchX0J0GozDyGtkuqzpN599amf5HNtoA_DGUlJcb9EE5zxo"/>
          </div>
          <img alt="Classic fountain pen" className="absolute top-24 left-24 w-48 h-12 object-contain transform -rotate-45 drop-shadow-lg z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2P4o9OpwYLGwxRSuMuA38yZO6v48wZYCPdQTWWe0OWnUu0eqtH65OEWKu0QXw_GLpYvUK2Rh1TNM_JAtxcNGAzhMIOv1JT9LhI_qTBmq3-y-QPbbRG4lccmKYYN5MawB39LwVh8LMXVqBRdTcjQgCbrjc5yhjj1rzYJA-7L3pIcaZNsgXjUwceNUS9FAyFILcXwvmdq0mdkvcdX-9ot8tSjbzRZ7pKtOZbD3EkzFlOBruX1Lnxek2GCPhIA6SUHgdTlpvD6wYsdg"/>
        </div>
      </div>
      
      {/* Bottom Right Decoration */}
      <div className="absolute -bottom-16 -right-16 w-[36rem] h-[36rem] opacity-40 z-0 hidden lg:block">
        <div className="relative w-full h-full">
          <img alt="Weathered leather journal" className="absolute bottom-20 right-10 w-96 h-96 object-cover rounded-xl shadow-2xl transform rotate-12 sepia-[0.2]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKxlvkAg1MJ-qhLh88O_b029DCTf0kaU-KQL2vksEIjL8JFp0auZIkPvbon6u_gYZcblSPDjA8sx71DluZlVmGWBVU8lykBjfZii8R-ULeZZLrHwbEHibZ9cSbCu_KnlznM2VNeGOHZtPAvadIBj24DOhBR20qMNoSbwT3QdGGoaDjb5NL8phR15hP6T4scR2F8oZJGXpOK8Grn3fJrIZe_KnG7bGrLLFt8RcSquURjMC4DI7hPSMHpaASLV3vDzHKj9zrPYSv7Ss"/>
          <div className="absolute bottom-44 right-32 polaroid-frame transform -rotate-6 z-0 grayscale-[0.2]">
            <img alt="Lone trekker on a foggy trail" className="w-36 h-36 object-cover shadow-inner" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCapQTZc3AhV9ShPUWGIMiJQYLZSsOerVspp_UBpQc-uiAb76ImT7aKGCeth_GrHKwud9aclMZMnwBm7CC6lmVOLxcuaFYLKWgAMrS4ouakUksSMynI0zdvzXkBm6OttmGyMUkE49YpR8LB_RlghSqCwArFEAXNNxuP8ouxPHEi4L8GfTNv9vOKd2Bg24cFnXrFs1NSCYUnbGfK4JHDwJsBXl4Mh0xmMcmcfmEqy5baIgPvzPQtmfsJne1e-S5SCeXi0qX_76_0-44"/>
          </div>
          <img alt="Vintage brass binoculars" className="absolute bottom-40 right-40 w-56 h-56 object-contain transform -rotate-12 drop-shadow-xl z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOxJZvhQozt-i9ch2NbTiuehtAQ-9X1BUlcONS0UkcHFzbDb5L0qy6owzZ3dfsHCyzB5jBYn9pP5Qm86Fw076lx0DparLCvEU4P0eFJ3IfytTrkzctcYjjIRapV47sTur9XiArym1HMQPQqxMCbM8DufMRScIu05ipYo2IbbMxXKhjjzWOMU2Afk65TLBJu0FvYQg5DmBqD5YcptYxk-vrQzfREM78lrQ4T7xxmqODIINlAsuK264HD3F_sS1DRe9WbZ7a9lJH3Zc"/>
        </div>
      </div>
      
      {/* Main Sign Up Form */}
      <main className="relative z-10 w-full max-w-md">
        <div className="relative bg-surface-container-lowest/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-10 w-full border border-outline-variant/30">
          <header className="text-center mb-8 relative">
            <button 
              type="button"
              onClick={() => navigate('/')} 
              className="absolute -top-4 -right-4 p-2 text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
            
            <div className="w-12 h-12 mx-auto mb-6 border-2 border-outline-variant rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
            </div>
            
            <h1 className="font-headline italic font-semibold text-3xl text-on-surface mb-2 tracking-tight">Begin Your Narrative</h1>
            <p className="font-body text-on-surface-variant text-sm">Every great journey starts with a single entry.</p>
          </header>
          
          <form className="space-y-5" onSubmit={handleSignup}>
            <div>
              <label htmlFor="name" className="block font-label text-sm text-on-surface-variant mb-1.5 ml-1 font-medium">Full name</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg group-focus-within:text-primary transition-colors">person</span>
                <input id="name" name="name" type="text" placeholder="Matt Welsh" required className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary pl-11 pr-4 py-3 rounded-xl text-on-surface font-body transition-all placeholder:text-outline-variant"/>
              </div>
            </div>
            
            <div>
              <label htmlFor="email" className="block font-label text-sm text-on-surface-variant mb-1.5 ml-1 font-medium">Email address</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg group-focus-within:text-primary transition-colors">mail</span>
                <input id="email" name="email" type="email" placeholder="hi@yourcompany.com" required className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary pl-11 pr-4 py-3 rounded-xl text-on-surface font-body transition-all placeholder:text-outline-variant"/>
              </div>
            </div>
            
            <div>
              <label htmlFor="password" className="block font-label text-sm text-on-surface-variant mb-1.5 ml-1 font-medium">Password</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg group-focus-within:text-primary transition-colors">lock</span>
                <input id="password" name="password" type="password" placeholder="Create a secure password" required className="w-full bg-surface-container-lowest border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary pl-11 pr-4 py-3 rounded-xl text-on-surface font-body transition-all placeholder:text-outline-variant"/>
              </div>
            </div>
            
            <div className="pt-4">
              <button type="submit" className="w-full bg-primary text-on-primary font-body font-semibold py-3.5 px-4 rounded-xl hover:bg-primary-container hover:text-on-primary-container active:scale-[0.98] transition-all shadow-md">
                Create My Journal
              </button>
            </div>
            
            <div className="relative py-2 flex items-center justify-center">
              <div className="absolute inset-x-0 h-px bg-outline-variant/50 top-1/2 -translate-y-1/2"></div>
              <span className="relative bg-surface-container-lowest px-4 text-xs text-on-surface-variant font-medium tracking-widest uppercase">Or</span>
            </div>
            
            <div>
              <button type="button" onClick={handleGoogleSignup} className="w-full bg-surface-container-lowest text-on-surface font-body font-semibold py-3 px-4 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors flex items-center justify-center gap-3">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                Continue with Google
              </button>
            </div>
          </form>
          
          <footer className="mt-8 text-center">
            <p className="font-body text-sm text-on-surface-variant">
              Already exploring? <NavLink className="text-on-surface font-semibold underline decoration-outline-variant hover:decoration-primary underline-offset-4 transition-all" to="/login">Return to Login</NavLink>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Signup;
