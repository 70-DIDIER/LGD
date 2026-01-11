
import React from 'react';
import { Linkedin, Mail, Twitter } from 'lucide-react';

const TeamMember: React.FC<{ name: string, role: string, bio: string, image: string }> = ({ name, role, bio, image }) => (
  <div className="bg-white rounded-[3rem] p-10 shadow-xl hover:shadow-[0_30px_60px_-15px_rgba(105,139,200,0.3)] transition-all border border-gray-100 group">
    <div className="relative mb-10 flex justify-center">
      <div className="w-56 h-56 rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-105">
        <img src={image} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
      </div>
      <div className="absolute -bottom-5 bg-primary text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl border-4 border-white">
        {role}
      </div>
    </div>
    <div className="text-center">
      <h3 className="text-3xl font-black text-secondary mb-4 tracking-tighter">{name}</h3>
      <p className="text-secondary/70 font-bold leading-relaxed mb-10 text-lg">
        {bio}
      </p>
      <div className="flex justify-center space-x-5">
        {[Linkedin, Twitter, Mail].map((Icon, idx) => (
          <a key={idx} href="#" className="p-4 rounded-2xl bg-slate-50 text-primary hover:bg-primary hover:text-white transition-all shadow-sm">
            <Icon className="w-6 h-6" />
          </a>
        ))}
      </div>
    </div>
  </div>
);

const Team: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center max-w-4xl mx-auto mb-24">
        <span className="text-primary font-black tracking-[0.4em] uppercase text-xs mb-6 block border-b-2 border-primary/20 pb-4 inline-block">Leadership</span>
        <h2 className="text-5xl md:text-7xl font-black text-secondary mb-8 leading-tight tracking-tighter">
          Ceux qui font <br/>
          <span className="text-primary">bouger les lignes.</span>
        </h2>
        <p className="text-xl text-secondary/60 font-bold max-w-2xl mx-auto">
          Une équipe soudée, compétente et résolument tournée vers l'avenir du Togo rural.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <TeamMember 
          name="M. Koffi Agbessim"
          role="Directeur Exécutif"
          bio="Visionnaire et fondateur, Koffi dédie sa vie à l'autonomisation des groupements villageois."
          image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        />
        <TeamMember 
          name="Mme. Akofa Mensah"
          role="Responsable Programmes"
          bio="Architecte de nos interventions terrain, elle assure l'efficacité de chaque projet communautaire."
          image="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        />
        <TeamMember 
          name="M. Kodjo Dogbe"
          role="Coordinateur Visa"
          bio="Expert en mobilité, il transforme les rêves d'études internationales en réalités concrètes."
          image="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        />
      </div>
    </div>
  );
};

export default Team;
