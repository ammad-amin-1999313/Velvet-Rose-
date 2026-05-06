import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export const BookingSection = () => {
  return (
    <section id="book" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center bg-base rounded-[40px] overflow-hidden shadow-2xl p-8 lg:p-0">
          
          {/* Left: Info */}
          <div className="lg:w-1/2 lg:p-16">
            <span className="text-primary uppercase tracking-widest text-sm font-bold mb-4 block">Reservation</span>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso mb-8 leading-tight">Your Transformation Begins Here</h2>
            
            <div className="space-y-8">
              {[
                { title: "Select Your Ritual", desc: "Choose from our curated menu of high-end beauty services." },
                { title: "Choose Your Time", desc: "Our real-time calendar shows the most convenient slots for your schedule." },
                { title: "Secure Your Spot", desc: "Confirm with a minimal deposit to lock in your luxury appointment." }
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-espresso mb-1">{step.title}</h3>
                    <p className="text-accent/70 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-6 bg-secondary rounded-2xl border border-primary/5 italic text-accent/80 text-sm">
              "Indulge in a space where time slows down and your natural beauty is our only focus."
            </div>
          </div>

          {/* Right: Mock Form */}
          <div className="lg:w-1/2 bg-base lg:p-16 w-full">
            <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-xl border border-primary/10">
              <h3 className="font-serif text-2xl text-espresso mb-8 text-center italic">Ready to Glow?</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold text-accent uppercase mb-2 tracking-wide">Select Service</label>
                  <select className="w-full bg-secondary border-none rounded-xl py-4 px-4 text-espresso focus:ring-2 focus:ring-primary transition-all">
                    <option>Full Lash Set - Volume</option>
                    <option>Gel Mani + Nail Art</option>
                    <option>Signature Hydra-Skincare</option>
                    <option>Velvet Brow Lamination</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-accent uppercase mb-2 tracking-wide">Date</label>
                    <input type="date" className="w-full bg-secondary border-none rounded-xl py-4 px-4 text-espresso focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-accent uppercase mb-2 tracking-wide">Time</label>
                    <input type="time" className="w-full bg-secondary border-none rounded-xl py-4 px-4 text-espresso focus:ring-2 focus:ring-primary transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-accent uppercase mb-2 tracking-wide">Full Name</label>
                  <input type="text" placeholder="Victoria Rose" className="w-full bg-secondary border-none rounded-xl py-4 px-4 text-espresso focus:ring-2 focus:ring-primary transition-all" />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group"
                >
                  Confirm & Pay Deposit
                </motion.button>
                <p className="text-[10px] text-center text-accent/50 uppercase tracking-widest mt-4">
                  Secure Payment Powered by RosePay
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
