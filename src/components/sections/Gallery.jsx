import { RevealOnScroll } from '../RevealOnScroll';

export const Gallery = () => {
  const images = [
    { id: 1, src: "/gallery/crud1.png", alt: "Project crud operation" },
    { id: 2, src: "/gallery/form.avif", alt: "Project form" },
    { id: 3, src: "/gallery/html.png", alt: "Project html" },
    { id: 4, src: "/gallery/css.jpg", alt: "Project css" },
    { id: 5, src: "/gallery/javascript.png", alt: "Project JavaScript" },
    { id: 6, src: "/gallery/php.jpg", alt: "Project PHP" }
  ];

  return (
    <section id="gallery" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Gallery
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image) => (
              <div 
                key={image.id}
                className="relative group overflow-hidden rounded-xl border border-white/10 hover:border-blue-500/30 transition-all"
              >
                <img 
                  src={image.src} 
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white p-4 font-semibold">{image.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
