
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  setPage: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ setPage, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Accueil', id: 'home' },
    { name: 'À Propos', id: 'about' },
    { name: 'Visa Études', id: 'visa' },
    { name: 'Équipe', id: 'team' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setPage(id);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-primary shadow-2xl py-4 h-28 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center">
          {/* Logo LGD Reconstitution Fidèle */}
          <div 
            className="flex items-center space-x-4 cursor-pointer group bg-white px-5 py-3 rounded-2xl shadow-lg transform transition-transform hover:scale-105"
            onClick={() => handleNavClick('home')}
          >
            <div className="flex items-end space-x-1 h-12">
              <div className="w-2 h-5 bg-[#475E88] rounded-sm transform skew-x-[-15deg]"></div>
              <div className="w-2 h-9 bg-[#698BC8] rounded-sm transform skew-x-[-15deg]"></div>
              <div className="w-2 h-12 bg-[#475E88] rounded-sm transform skew-x-[-15deg]"></div>
              <div className="w-2 h-8 bg-[#698BC8] rounded-sm transform skew-x-[-15deg]"></div>
            </div>
            <span className="text-5xl font-extrabold tracking-tighter text-[#1a1a1a]">LGD</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-sm font-bold uppercase tracking-[0.2em] transition-all relative group text-white ${currentPage === link.id ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-full h-1 bg-white rounded-full transition-all duration-300 ${currentPage === link.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
              </button>
            ))}
            <button 
              onClick={() => handleNavClick('contact')}
              className="px-8 py-4 bg-secondary text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-white hover:text-secondary transition-all shadow-xl"
            >
              Faire un don
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-3 rounded-2xl bg-white/20 text-white"
            >
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-primary fixed inset-0 z-[60] flex flex-col items-center justify-center space-y-8 animate-in fade-in duration-300">
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-10 right-10 p-4 rounded-full bg-white/10 text-white"
          >
            <X className="w-10 h-10" />
          </button>
          
          <div className="bg-white px-8 py-4 rounded-2xl mb-6">
            <span className="text-6xl font-black text-black">LGD</span>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-3xl font-black text-white uppercase tracking-widest ${currentPage === link.id ? 'text-secondary' : ''}`}
            >
              {link.name}
            </button>
          ))}
          
          <button 
            onClick={() => handleNavClick('contact')}
            className="px-12 py-6 bg-white text-primary font-black rounded-3xl shadow-2xl text-xl uppercase tracking-widest mt-10"
          >
            Soutenir LGD
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
