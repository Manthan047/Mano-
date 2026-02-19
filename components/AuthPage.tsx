
import React, { useState } from 'react';
import { User } from '../types';

interface AuthPageProps {
  onAuthSuccess: (user: User) => void;
}

const LogoIcon = ({ className = "w-16 h-16" }: { className?: string }) => (
  <div className={`${className} relative flex items-center justify-center mx-auto`}>
    <svg viewBox="0 0 100 100" className="w-full h-full fill-white drop-shadow-xl">
      <path d="M20 80 L20 20 L50 50 L80 20 L80 80 L65 80 L65 45 L50 60 L35 45 L35 80 Z" />
      <rect x="45" y="70" width="10" height="10" className="fill-indigo-300" />
    </svg>
  </div>
);

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'register') {
      alert("Account created successfully! Now please sign in.");
      setMode('login');
      return;
    }
    
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.email}`
    };
    onAuthSuccess(mockUser);
  };

  return (
    <div className="app-height flex items-center justify-center bg-zinc-950 px-6 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-zinc-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10 space-y-6">
          <LogoIcon />
          <div className="space-y-4">
            <h1 className="text-white text-5xl font-black tracking-[0.2em] uppercase">Mano</h1>
            <p className="text-zinc-500 font-medium serif italic max-w-xs mx-auto">
              "Intellect is the eye of the soul."
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 ml-1">Identity</label>
                <input 
                  type="text" 
                  required 
                  className="w-full px-5 py-4 rounded-2xl bg-zinc-50 border-none focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-semibold"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            )}
            
            <div>
              <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 ml-1">Electronic Mail</label>
              <input 
                type="email" 
                required 
                className="w-full px-5 py-4 rounded-2xl bg-zinc-50 border-none focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-semibold"
                placeholder="email@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 ml-1">Security Code</label>
              <input 
                type="password" 
                required 
                className="w-full px-5 py-4 rounded-2xl bg-zinc-50 border-none focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-semibold"
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-zinc-950 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-zinc-800 active:scale-[0.98] transition-all shadow-xl shadow-zinc-200 mt-4"
            >
              {mode === 'register' ? 'Generate Access' : 'Establish Connection'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => setMode(mode === 'register' ? 'login' : 'register')} 
              className="text-xs font-bold text-zinc-400 uppercase tracking-widest hover:text-indigo-600 transition-colors"
            >
              {mode === 'register' ? 'Already a member? Sign In' : 'New here? Create Account'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
