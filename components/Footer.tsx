
import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

interface FooterProps {
  setPage: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ setPage }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-secondary text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-10 bg-white inline-flex px-4 py-2 rounded-xl">
              <div className="flex items-end space-x-0.5 h-6">
                <div className="w-1 h-2.5 bg-[#475E88] rounded-sm transform skew-x-[-15deg]"></div>
                <div className="w-1 h-4.5 bg-[#698BC8] rounded-sm transform skew-x-[-15deg]"></div>
                <div className="w-1 h-6 bg-[#475E88] rounded-sm transform skew-x-[-15deg]"></div>
                <div className="w-1 h-4 bg-[#698BC8] rounded-sm transform skew-x-[-15deg]"></div>
              </div>
              <span className="text-2xl font-black tracking-tighter text-black">LGD</span>
            </div>
            <p className="text-blue-100/70 font-bold leading-relaxed mb-10 text-lg">
              Catalyseur de développement solidaire au Togo. Ensemble, transformons les ressources locales en opportunités globales.
            </p>
            <div className="flex space-x-5">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-primary transition-all text-white border border-white/5">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 uppercase tracking-widest relative inline-block">
              Navigation
              <span className="absolute -bottom-3 left-0 w-12 h-1.5 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-5 font-bold text-blue-100/70 text-lg">
              <li><button onClick={() => setPage('home')} className="hover:text-primary transition-colors flex items-center group">Accueil</button></li>
              <li><button onClick={() => setPage('about')} className="hover:text-primary transition-colors flex items-center group">À Propos</button></li>
              <li><button onClick={() => setPage('visa')} className="hover:text-primary transition-colors flex items-center group">Visa Études</button></li>
              <li><button onClick={() => setPage('team')} className="hover:text-primary transition-colors flex items-center group">Équipe</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 uppercase tracking-widest relative inline-block">
              Impact
              <span className="absolute -bottom-3 left-0 w-12 h-1.5 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-5 font-bold text-blue-100/70 text-lg">
              <li><a href="#" className="hover:text-primary transition-colors">Éducation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Agriculture</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Santé Rurale</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Écologie</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-black mb-10 uppercase tracking-widest relative inline-block">
              Rejoindre
              <span className="absolute -bottom-3 left-0 w-12 h-1.5 bg-primary rounded-full" />
            </h4>
            <p className="text-lg text-blue-100/70 mb-8 font-bold leading-snug">Soutenez nos actions par votre expertise ou vos dons.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="votre@email.com" 
                className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-6 px-8 outline-none focus:ring-4 focus:ring-primary/50 transition-all font-bold pr-20"
              />
              <button className="absolute right-3 top-3 bottom-3 bg-primary px-5 rounded-xl hover:bg-white hover:text-secondary transition-all shadow-lg">
                <ArrowRight className="w-7 h-7" />
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-sm font-black text-blue-100/30 uppercase tracking-[0.2em]">
          <p>© {currentYear} LGD-TOGO. Ligue des Groupements pour le Développement.</p>
          <div className="flex space-x-10">
            <a href="#" className="hover:text-white transition-colors">Légal</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
