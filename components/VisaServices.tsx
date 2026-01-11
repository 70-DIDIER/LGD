
import React from 'react';
import { GraduationCap, FileText, CheckCircle, Plane, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';

const Step: React.FC<{ icon: React.ReactNode, title: string, text: string }> = ({ icon, title, text }) => (
  <div className="flex items-start space-x-6 p-6 rounded-3xl bg-white/5 hover:bg-white/10 transition-all border border-white/10 group cursor-default">
    <div className="flex-shrink-0 w-14 h-14 bg-white text-secondary rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div>
      <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h4>
      <p className="text-blue-100 text-sm leading-relaxed font-medium opacity-80">{text}</p>
    </div>
  </div>
);

const VisaServices: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-20 items-stretch">
        <div className="lg:w-1/2 flex flex-col justify-center">
          <div className="inline-flex items-center px-4 py-1.5 bg-primary/20 rounded-full text-white text-xs font-black uppercase tracking-widest mb-8 border border-white/20">
            <GraduationCap className="mr-2 w-4 h-4" />
            Mobilité Académique
          </div>
          <h3 className="text-4xl md:text-6xl font-extrabold mb-10 leading-[1.1]">
            Visez l'excellence <br/>
            <span className="text-primary">à l'international</span>
          </h3>
          <p className="text-xl text-blue-50 mb-12 leading-relaxed opacity-90 font-medium">
            Parce que votre avenir ne s'arrête pas aux frontières, nous facilitons votre projet d'études supérieures en Europe, au Canada ou en Afrique.
          </p>

          <div className="grid grid-cols-1 gap-6">
            <Step 
              icon={<FileText className="w-6 h-6" />}
              title="Accompagnement Administratif"
              text="Optimisation de votre dossier académique pour maximiser les chances d'admission."
            />
            <Step 
              icon={<ShieldCheck className="w-6 h-6" />}
              title="Préparation aux Entretiens"
              text="Simulations réelles pour réussir vos entretiens Campus France et consulaires."
            />
            <Step 
              icon={<Plane className="w-6 h-6" />}
              title="Logistique de Départ"
              text="Orientation sur le logement, les assurances et l'intégration culturelle."
            />
          </div>
        </div>

        <div className="lg:w-1/2">
          <div className="bg-white text-gray-900 p-10 md:p-16 rounded-[3rem] shadow-2xl relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 -mr-20 -mt-20 rounded-full" />
            
            <div className="relative z-10">
              <h4 className="text-3xl font-black text-secondary mb-4">Prêt à décoller ?</h4>
              <p className="text-gray-500 font-medium mb-10">Remplissez ce formulaire pour une évaluation gratuite de votre profil.</p>
              
              <form className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider ml-1">Nom Complet</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none font-medium" placeholder="Ex: Koffi Mensah" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary uppercase tracking-wider ml-1">Email</label>
                    <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none font-medium" placeholder="koffi@email.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary uppercase tracking-wider ml-1">Destination</label>
                    <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none font-medium appearance-none">
                      <option>France</option>
                      <option>Canada</option>
                      <option>Belgique</option>
                      <option>Autre</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-secondary uppercase tracking-wider ml-1">Votre Projet en quelques mots</label>
                  <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-primary focus:bg-white transition-all outline-none font-medium" placeholder="Quelle formation visez-vous ?"></textarea>
                </div>

                <button className="group w-full py-5 bg-primary text-white font-black rounded-2xl hover:bg-secondary transition-all shadow-xl flex items-center justify-center text-lg">
                  Lancer mon évaluation
                  <ArrowUpRight className="ml-2 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisaServices;
