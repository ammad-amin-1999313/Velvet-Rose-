import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with 20% Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] scale-105 animate-[kenburns_20s_infinite_alternate]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=2000')" }}
      />
      <div className="absolute inset-0 bg-espresso/30" />
      
      <div className="container mx-auto px-4 relative z-10 text-center text-base">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          {/* Floating Badge */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="bg-highlight/90 backdrop-blur-md px-6 py-2 rounded-full text-espresso text-xs font-bold uppercase tracking-[0.2em] mb-8 flex items-center gap-2 shadow-2xl"
          >
            <Star className="w-4 h-4 fill-espresso" />
            Rated #1 Beauty Salon in Los Angeles
          </motion.div>

          <h1 className="font-serif text-6xl md:text-8xl lg:text-[120px] mb-6 leading-[0.9] max-w-4xl tracking-tighter">
            Where Beauty <br /> Meets <span className="italic">Confidence</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 max-w-2xl font-light tracking-wide opacity-90 mx-auto">
            Experience luxury lash artistry and precision skincare curated for the modern woman. Book your transformation instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <motion.a 
              href="#book"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-base px-10 py-5 rounded-full font-bold text-lg shadow-2xl shadow-primary/40 hover:bg-accent transition-all"
            >
              Book Now
            </motion.a>
            <motion.a 
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
            >
              View Services
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-base to-transparent" />
    </section>
  );
};
