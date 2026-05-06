import { motion } from 'motion/react';

export const OfferSection = () => {
  return (
    <section className="py-24 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="container mx-auto bg-primary rounded-[40px] p-12 lg:p-24 text-center text-base shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')] opacity-10" />
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="uppercase tracking-[0.3em] text-xs font-bold mb-6 block opacity-80">Exclusive Invitation</span>
          <h2 className="font-serif text-4xl md:text-6xl mb-8 leading-tight">Get 15% Off Your First Appointment</h2>
          <p className="text-base/80 mb-12 text-lg">
            Join our inner circle for luxury beauty trends, early access to new rituals, and an exclusive welcome gift.
          </p>
          
          <form className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-white/10 backdrop-blur-md border border-white/20 rounded-full py-4 px-8 text-base placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white transition-all"
            />
            <button className="bg-espresso text-base px-10 py-4 rounded-full font-bold hover:bg-black transition-all shadow-xl shadow-black/20">
              Join Now
            </button>
          </form>
          
          <p className="text-[10px] mt-6 opacity-60 uppercase tracking-widest">
            Privacy Guaranteed. Unsubscribe at any time.
          </p>
        </div>
      </motion.div>
    </section>
  );
};
