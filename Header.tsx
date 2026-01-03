
import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { login } from '../services/dataService';
import { getNotificationStatus, requestNotificationPermission } from '../services/notificationService';

interface HeaderProps {
  user: User | null;
  onLogin: (user: User) => void;
  onLogout: () => void;
  setView: (view: 'home' | 'dashboard') => void;
  currentView: string;
}

const Header: React.FC<HeaderProps> = ({ user, onLogin, onLogout, setView, currentView }) => {
  const [notifStatus, setNotifStatus] = useState<NotificationPermission>('default');

  useEffect(() => {
    setNotifStatus(getNotificationStatus());
  }, []);

  const handleToggleNotifications = async () => {
    const success = await requestNotificationPermission();
    if (success) setNotifStatus('granted');
  };

  return (
    <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div 
          className="font-bebas text-4xl italic tracking-tighter cursor-pointer hover:text-[#d4ff00] transition"
          onClick={() => setView('home')}
        >
          PULSE
        </div>

        <nav className="hidden md:flex items-center space-x-8 font-semibold text-sm uppercase tracking-widest">
          <button onClick={() => setView('home')} className={`hover:text-[#d4ff00] transition ${currentView === 'home' ? 'text-[#d4ff00]' : ''}`}>Site</button>
          {user && (
            <button onClick={() => setView('dashboard')} className={`hover:text-[#d4ff00] transition ${currentView === 'dashboard' ? 'text-[#d4ff00]' : ''}`}>
              {user.role === UserRole.TRAINER ? 'Admin' : 'My Workouts'}
            </button>
          )}
        </nav>

        <div className="flex items-center space-x-4">
          {/* Notification Bell */}
          <button 
            onClick={handleToggleNotifications}
            className={`p-2 rounded-full transition-all duration-300 ${notifStatus === 'granted' ? 'text-[#d4ff00] drop-shadow-[0_0_8px_rgba(212,255,0,0.5)]' : 'text-zinc-500 hover:text-white'}`}
            title={notifStatus === 'granted' ? 'Notifications Enabled' : 'Enable Notifications'}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>

          {!user ? (
            <div className="flex space-x-2">
               <button 
                onClick={() => onLogin(login(UserRole.TRAINER))}
                className="text-xs border border-zinc-700 hover:border-[#d4ff00] px-3 py-1.5 rounded uppercase font-bold transition"
              >
                Trainer Portal
              </button>
              <button 
                onClick={() => onLogin(login(UserRole.CLIENT))}
                className="bg-[#d4ff00] text-black px-5 py-2 rounded-full uppercase font-bold text-sm lime-glow hover:scale-105 transition active:scale-95"
              >
                Join Now
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <span className="text-zinc-400 text-sm hidden sm:inline">Hello, {user.name}</span>
              <button 
                onClick={onLogout}
                className="text-zinc-500 hover:text-white transition text-xs uppercase font-bold"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
