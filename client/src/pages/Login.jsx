import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import explorerImage from '../assets/teen_explorer.png';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login({ name: 'Alex Wanderer', avatar: 'https://ui-avatars.com/api/?name=Alex+Wanderer&background=173901&color=fff' });
    navigate('/');
  };

  const handleGoogleLogin = () => {
    login({ name: 'Alex Wanderer', avatar: 'https://ui-avatars.com/api/?name=Alex+Wanderer&background=173901&color=fff' });
    navigate('/');
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen relative overflow-x-hidden selection:bg-secondary/20 selection:text-primary">
      {/* Grain Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[0] bg-noise opacity-50 mix-blend-multiply"></div>
      
      <div className="min-h-screen flex items-center justify-center p-4 md:p-8 lg:p-12 relative z-10">
        
        {/* Main Container */}
        <main className="w-full max-w-6xl flex flex-col lg:flex-row relative z-10">
          
          {/* Left Column: Form Area */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 py-12 md:px-16 lg:px-24 bg-surface-container-low z-20 relative pt-16 rounded-l-lg shadow-xl lg:shadow-none">
            
            {/* TopAppBar (Brand Anchor) */}
            <header className="absolute top-8 left-6 md:left-16 lg:left-24 cursor-pointer" onClick={() => navigate('/')}>
              <div className="text-2xl font-semibold italic text-primary font-headline hover:text-secondary transition-colors">The Analog Narrative</div>
            </header>
            
            <div className="max-w-md w-full mx-auto space-y-12">
              
              {/* Header Group */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-headline italic font-semibold text-primary tracking-tight">Welcome Back, Traveler</h1>
                <p className="text-on-surface-variant font-body text-lg leading-relaxed">Continue your narrative journey.</p>
              </div>
              
              {/* Form */}
              <form onSubmit={handleLogin} className="space-y-8">
                <div className="space-y-6">
                  
                  {/* Email Input */}
                  <div className="relative group">
                    <label className="block text-xs font-label uppercase tracking-[0.05em] text-on-surface-variant mb-2" htmlFor="email">Email Address</label>
                    <input id="email" name="email" type="email" placeholder="your@email.com" required className="w-full bg-surface-container-highest border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface font-body transition-colors duration-300 rounded-t-DEFAULT"/>
                  </div>
                  
                  {/* Password Input */}
                  <div className="relative group">
                    <label className="block text-xs font-label uppercase tracking-[0.05em] text-on-surface-variant mb-2" htmlFor="password">Password</label>
                    <input id="password" name="password" type="password" placeholder="••••••••" required className="w-full bg-surface-container-highest border-0 border-b-2 border-surface-variant focus:border-primary focus:ring-0 px-4 py-3 text-on-surface font-body transition-colors duration-300 rounded-t-DEFAULT"/>
                    <button type="button" className="absolute right-4 top-9 text-on-surface-variant hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-xl">visibility</span>
                    </button>
                  </div>
                </div>
                
                {/* Forgot Password Link */}
                <div className="flex justify-end">
                  <a href="#" className="text-sm font-label text-secondary hover:text-primary underline decoration-secondary/30 hover:decoration-primary underline-offset-4 transition-colors">Forgot your password?</a>
                </div>
                
                {/* Actions */}
                <div className="space-y-4 pt-4">
                  <button type="submit" className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-4 px-6 rounded-md font-body font-medium flex items-center justify-center gap-3 hover:scale-[1.01] hover:rotate-1 transition-transform duration-300 shadow-[0px_8px_16px_rgba(28,28,0,0.2)]">
                    <span>Resume My Journal</span>
                    <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>arrow_forward</span>
                  </button>
                  
                  <div className="relative flex items-center py-4">
                    <div className="flex-grow border-t border-surface-dim"></div>
                    <span className="flex-shrink-0 mx-4 text-xs font-label uppercase tracking-widest text-on-surface-variant">Or</span>
                    <div className="flex-grow border-t border-surface-dim"></div>
                  </div>
                  
                  {/* Improved Google Button */}
                  <button 
                    type="button" 
                    onClick={handleGoogleLogin}
                    className="w-full bg-surface-container-lowest text-primary py-4 px-6 rounded-md font-body font-medium flex items-center justify-center gap-3 hover:bg-surface-container-highest transition-all duration-300 shadow-md hover:shadow-lg border border-outline-variant/30"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                    </svg>
                    <span>Continue with Google</span>
                  </button>
                </div>
              </form>
              
              {/* Footer Area */}
              <div className="pt-8 pb-4">
                <p className="text-center font-body text-on-surface-variant">
                  New to the journey? <NavLink to="/signup" className="text-primary font-medium underline decoration-primary/30 hover:decoration-primary underline-offset-4 transition-all hover:text-secondary">Create an Account</NavLink>
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Column: Image Area */}
          <div className="hidden lg:block lg:w-1/2 relative bg-surface-container overflow-hidden min-h-[600px] z-10 rounded-r-lg shadow-[0px_20px_40px_rgba(28,28,24,0.06)] transform rotate-[1deg] translate-y-4 origin-bottom-right">
            
            {/* Image Container with Filter */}
            <div className="absolute inset-0 filter saturate-[0.82] sepia-[0.05]">
              <img 
                alt="vintage style photo of an explorer holding a flashlight pointing left, dark moody lighting with warm cinematic glow, natural landscape setting, earthy tones" 
                className="w-full h-full object-cover object-center scale-105" 
                src={explorerImage}
              />
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute bottom-8 right-8 text-on-primary bg-primary-container/80 backdrop-blur-md px-4 py-2 font-label text-xs uppercase tracking-widest border border-on-primary/20 rounded-DEFAULT shadow-lg transform -rotate-2">
              Vol. IV — The Expedition
            </div>
            
            {/* Gradient Overlay for smooth transition to image */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-surface-container-low/40 mix-blend-overlay"></div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Login;
