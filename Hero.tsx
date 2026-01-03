
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/gym/1920/1080" 
          alt="Gym background" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="font-bebas text-7xl md:text-9xl italic leading-none mb-4 animate-in fade-in slide-in-from-left duration-1000">
            EMBRACE THE <span className="text-[#d4ff00]">GRIND</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-300 mb-8 max-w-xl">
            Where sweat meets science. Train with professional athletes and expert coaches in a state-of-the-art facility.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-[#d4ff00] text-black font-bold py-4 px-10 rounded-full text-lg uppercase transition-all hover:scale-105 lime-glow">
              Start Free Trial
            </button>
            <button className="border-2 border-white/20 hover:border-white text-white font-bold py-4 px-10 rounded-full text-lg uppercase transition-all">
              View Classes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
