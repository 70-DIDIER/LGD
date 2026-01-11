
import React from 'react';
import { BookOpen, Stethoscope, Leaf, Sprout, ShoppingCart, Globe2 } from 'lucide-react';

const DomainCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="p-10 bg-white border border-gray-100 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all group flex flex-col h-full hover:-translate-y-2 duration-500">
    <div className="w-16 h-16 bg-slate-50 text-secondary rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-sm">
      {icon}
    </div>
    <h3 className="text-2xl font-black text-secondary mb-4 tracking-tight group-hover:text-primary transition-colors">{title}</h3>
    <p className="text-gray-500 font-medium leading-relaxed flex-grow">{desc}</p>
    <div className="mt-8 pt-6 border-t border-gray-50 flex items-center text-primary font-bold text-sm uppercase tracking-widest cursor-pointer group/link">
      En savoir plus 
      <div className="ml-2 w-0 group-hover/link:w-6 h-[2px] bg-primary transition-all duration-300" />
    </div>
  </div>
);

const Domains: React.FC = () => {
  const domains = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Éducation & Jeunesse",
      desc: "Nous luttons contre l'analphabétisme et offrons des bourses aux enfants issus de milieux défavorisés."
    },
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Santé pour tous",
      desc: "Installation de cliniques mobiles et campagnes de vaccination dans les zones reculées de la préfecture."
    },
    {
      icon: <Sprout className="w-8 h-8" />,
      title: "Agriculture Durable",
      desc: "Formation aux techniques agroécologiques pour garantir une sécurité alimentaire durable."
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Action Climatique",
      desc: "Reboisement et protection des forêts sacrées en impliquant les communautés locales."
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Volontariat",
      desc: "Chantiers internationaux pour favoriser les échanges culturels et la solidarité mondiale."
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Micro-Commerce",
      desc: "Soutien aux femmes entrepreneures par des micro-crédits et formations en gestion."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="text-primary font-black tracking-[0.2em] uppercase text-sm mb-4 block">Notre Impact</span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-secondary mb-6 leading-tight">
          Agir sur tous <span className="text-primary">les fronts</span>
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          Notre approche holistique du développement nous permet de transformer durablement le quotidien des Togolais.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {domains.map((domain, index) => (
          <DomainCard key={index} {...domain} />
        ))}
      </div>
    </div>
  );
};

export default Domains;
