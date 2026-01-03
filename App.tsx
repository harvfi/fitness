
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TestimonialSection from './components/TestimonialSection';
import EventList from './components/EventList';
import GymMap from './components/GymMap';
import ClientDashboard from './components/ClientDashboard';
import TrainerDashboard from './components/TrainerDashboard';
import { User, UserRole } from './types';
import { getCurrentUser, logout as clearSession } from './services/dataService';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'home' | 'dashboard'>('home');

  useEffect(() => {
    const savedUser = getCurrentUser();
    if (savedUser) setUser(savedUser);
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    setView('dashboard');
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
    setView('home');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        user={user} 
        onLogin={handleLogin} 
        onLogout={handleLogout} 
        setView={setView}
        currentView={view}
      />
      
      <main className="flex-grow">
        {view === 'home' ? (
          <>
            <Hero />
            <TestimonialSection />
            <EventList />
            <GymMap />
          </>
        ) : (
          <div className="container mx-auto px-4 py-12">
            {user?.role === UserRole.CLIENT ? (
              <ClientDashboard user={user} />
            ) : (
              <TrainerDashboard user={user!} />
            )}
          </div>
        )}
      </main>

      <footer className="bg-zinc-900 py-12 border-t border-zinc-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-bebas text-4xl mb-4 italic">PULSE</h2>
          <p className="text-zinc-500 max-w-md mx-auto mb-8">
            The premium destination for those who refuse to settle. High-performance training, world-class facilities.
          </p>
          <div className="flex justify-center space-x-6 text-zinc-400">
            <a href="#" className="hover:text-[#d4ff00] transition">Instagram</a>
            <a href="#" className="hover:text-[#d4ff00] transition">Facebook</a>
            <a href="#" className="hover:text-[#d4ff00] transition">YouTube</a>
          </div>
          <p className="mt-8 text-zinc-600 text-sm">© 2024 PULSE FITNESS. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
