import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = ["All", "Lashes", "Nails", "Hair", "Brows"];

const galleryItems = [
  { id: 1, category: "Lashes", image: "https://images.unsplash.com/photo-1541461973491-474053c8f253?auto=format&fit=crop&q=80&w=800" },
  { id: 2, category: "Nails", image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800" },
  { id: 3, category: "Hair", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" },
  { id: 4, category: "Brows", image: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&q=80&w=800" },
  { id: 5, category: "Lashes", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800" },
  { id: 6, category: "Nails", image: "https://images.unsplash.com/photo-1632345031435-07acc36985f6?auto=format&fit=crop&q=80&w=800" },
];

export const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-base">
      <div className="container mx-auto px-4">
        <span className="section-subtitle">Visual Inspiration</span>
        <h2 className="section-title">The Art of Beauty</h2>
        
        <div className="flex flex-wrap justify-center gap-4 mt-12 mb-16">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat 
                ? "bg-primary text-base shadow-lg" 
                : "bg-secondary text-accent hover:bg-primary/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative group overflow-hidden rounded-2xl cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.category}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-espresso/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                  <div className="text-center">
                    <p className="text-secondary text-sm font-medium mb-4">{item.category}</p>
                    <button className="btn-primary py-2 px-6 text-sm">Book This Look</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
