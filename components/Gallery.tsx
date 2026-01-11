
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Atelier de lecture",
      category: "Éducation"
    },
    {
      url: "https://images.unsplash.com/photo-1547082299-de196ea013d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Don de livres",
      category: "Éducation"
    },
    {
      url: "https://images.unsplash.com/photo-1531206715517-5ca5c7f5ee06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Soutien agricole",
      category: "Agriculture"
    },
    {
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Sensibilisation scolaire",
      category: "Social"
    },
    {
      url: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Culture locale",
      category: "Communauté"
    },
    {
      url: "https://images.unsplash.com/photo-1536640712-4d4c5d506ec1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      caption: "Pépinière de poivre",
      category: "Environnement"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-blue-600 font-bold tracking-wider uppercase mb-2">Nos Réalisations</h2>
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Galerie de nos Activités</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.map((img, index) => (
          <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg aspect-square cursor-pointer">
            <img 
              src={img.url} 
              alt={img.caption} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-1">{img.category}</span>
              <h4 className="text-white font-bold text-lg">{img.caption}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
