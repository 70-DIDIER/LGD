
import React from 'react';
import { Calendar, MapPin, Target, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative group">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]">
              <img 
                src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Impact communautaire" 
                className="w-full h-[650px] object-cover grayscale-0 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            {/* Floating Stats Card - Correction des contrastes pour visibilité */}
            <div className="absolute -bottom-12 -right-12 z-20 bg-white p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border border-gray-100 hidden md:block max-w-[320px]">
              <div className="flex flex-col space-y-6">
                <div className="flex items-center space-x-5">
                  <div className="bg-primary p-4 rounded-2xl text-white shadow-lg">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-4xl font-black text-secondary leading-none">25+</p>
                    <p className="text-xs font-black text-secondary/60 uppercase tracking-[0.2em] mt-1">Années d'impact</p>
                  </div>
                </div>
                <div className="h-[1px] bg-gray-100 w-full" />
                <p className="text-sm font-bold text-secondary leading-relaxed">
                  Une présence ininterrompue au service du développement rural.
                </p>
              </div>
            </div>
            <div className="absolute -top-12 -left-12 w-80 h-80 bg-primary/20 rounded-full -z-10 blur-3xl" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-primary font-black tracking-[0.3em] uppercase text-xs mb-6 block border-l-4 border-primary pl-4">Origines & Mission</span>
          <h2 className="text-5xl md:text-6xl font-black text-secondary mb-10 leading-[1.1] tracking-tighter">
            Fondée pour <br/>
            <span className="text-primary">Servir le Togo.</span>
          </h2>
          <p className="text-xl text-secondary/80 mb-12 leading-relaxed font-semibold">
            Née le 5 Janvier 1997 à Kpalimé, L.G.D-TOGO est bien plus qu'une ONG. C'est une force collective dédiée à l'autonomie et à la dignité des populations de la région de Kloto.
          </p>
          
          <div className="space-y-8 mb-16">
            <div className="flex items-start space-x-8 p-8 rounded-[2rem] bg-white shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-500">
              <div className="bg-primary text-white p-5 rounded-2xl shadow-lg">
                <Calendar className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black text-secondary text-xl mb-2 tracking-tight">25 Ans de Résilience</h4>
                <p className="text-secondary/60 font-bold leading-relaxed">Reconnue officiellement en 2005, nous sommes le trait d'union entre ressources et besoins.</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-8 p-8 rounded-[2rem] bg-white shadow-sm border border-gray-100 hover:shadow-xl hover:border-primary/20 transition-all duration-500">
              <div className="bg-secondary text-white p-5 rounded-2xl shadow-lg">
                <MapPin className="w-7 h-7" />
              </div>
              <div>
                <h4 className="font-black text-secondary text-xl mb-2 tracking-tight">Kpalimé : Notre Cœur</h4>
                <p className="text-secondary/60 font-bold leading-relaxed">Situés au centre de Kloto, nous rayonnons par des actions concrètes de proximité.</p>
              </div>
            </div>
          </div>

          <div className="bg-primary p-10 rounded-[3rem] text-white shadow-[0_25px_50px_rgba(105,139,200,0.4)] transform hover:-rotate-1 transition-transform duration-500">
            <h4 className="text-2xl font-black mb-6 flex items-center tracking-tight">
              <Target className="mr-4 w-8 h-8" /> Notre Credo
            </h4>
            <p className="text-white text-lg leading-relaxed font-bold italic">
              "Le développement n'est pas un don, c'est une conquête. Nous outillons les groupements pour qu'ils deviennent les architectes de leur propre futur."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
