
import React from 'react';
import { ArrowRight, GraduationCap } from 'lucide-react';

interface HeroProps {
  setPage: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setPage }) => {
  return (
    <div className="relative min-h-screen flex items-center overflow-hidden pt-28">
      {/* Background with darker overlay for maximum text contrast */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[6000ms] scale-110"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1531206715517-5ca5c7f5ee06?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')`,
        }}
      />
      {/* Dark overlay to ensure white text is always visible */}
      <div className="absolute inset-0 z-[1] bg-black/50 md:bg-black/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white w-full py-20">
        <div className="max-w-4xl">
          <div className="inline-flex items-center px-6 py-2.5 rounded-full bg-primary/30 border border-white/20 text-xs font-black uppercase tracking-[0.25em] mb-10 backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-primary mr-4"></span>
            L'ONG DE RÉFÉRENCE AU TOGO
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold leading-[1.05] mb-8 tracking-tighter drop-shadow-xl">
            Bâtir un <br/>
            <span className="text-primary italic">impact durable.</span>
          </h1>
          
          <p className="text-xl md:text-3xl text-gray-100 mb-14 leading-relaxed max-w-2xl font-semibold drop-shadow-md">
            Depuis 25 ans, LGD-TOGO transforme les ressources locales en moteurs de développement pour la région de Kloto.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => setPage('about')}
              className="inline-flex items-center justify-center px-12 py-6 text-xl font-bold bg-primary text-white rounded-[2rem] hover:bg-white hover:text-primary transition-all shadow-[0_20px_50px_rgba(105,139,200,0.4)] hover:-translate-y-2 uppercase tracking-tighter"
            >
              Découvrir
              <ArrowRight className="ml-3 w-6 h-6" />
            </button>
            <button 
              onClick={() => setPage('visa')}
              className="inline-flex items-center justify-center px-12 py-6 text-xl font-bold bg-secondary text-white rounded-[2rem] hover:bg-white hover:text-secondary transition-all shadow-2xl hover:-translate-y-2 uppercase tracking-tighter border-2 border-transparent hover:border-secondary"
            >
              <GraduationCap className="mr-3 w-7 h-7" />
              Visa Études
            </button>
          </div>
        </div>
      </div>

      {/* Subtle bottom shadow instead of aggressive white gradient to avoid text washout */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/20 to-transparent z-[5]" />
    </div>
  );
};

export default Hero;
