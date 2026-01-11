
import React from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-1 bg-blue-900 p-8 md:p-12 text-white">
          <h3 className="text-2xl font-bold mb-8">Informations de Contact</h3>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <MapPin className="w-6 h-6 text-blue-400 mt-1" />
              <div>
                <p className="font-semibold">Siège Social</p>
                <p className="text-blue-200">Kpalimé, Kloto, Togo</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Phone className="w-6 h-6 text-blue-400 mt-1" />
              <div>
                <p className="font-semibold">Téléphone</p>
                <p className="text-blue-200">+228 XX XX XX XX</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Mail className="w-6 h-6 text-blue-400 mt-1" />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-blue-200">contact@lgd-togo.org</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Clock className="w-6 h-6 text-blue-400 mt-1" />
              <div>
                <p className="font-semibold">Horaires</p>
                <p className="text-blue-200">Lun - Ven: 08:00 - 17:00</p>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10">
            <h4 className="font-bold mb-4">Suivez-nous</h4>
            <div className="flex space-x-4">
              {['FB', 'TW', 'IG', 'LI'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all font-bold text-xs">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-8">Envoyez-nous un message</h3>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Votre Nom</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-600 outline-none" placeholder="Prénom Nom" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Objet</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-600 outline-none" placeholder="Question, Partenariat..." />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-blue-600 outline-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
            </div>
            <button className="px-10 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg transform hover:-translate-y-1">
              Envoyer le Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
