import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

export const TeamSection = () => {
  const team = [
    {
      name: "Lena Rose",
      role: "Studio Founder",
      specialty: "Advanced Lash Artistry",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Sabrina V.",
      role: "Master Technician",
      specialty: "Brow Lamination & Tint",
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&q=80&w=600"
    },
    {
      name: "Chloe Chen",
      role: "Senior Artist",
      specialty: "Creative Nail & Gel Art",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="team" className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 text-center">
        <span className="section-subtitle">Meet Our Artists</span>
        <h2 className="section-title">The Hands Behind the Beauty</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group"
            >
              <div className="w-64 h-80 relative rounded-full overflow-hidden mb-8 border-8 border-base shadow-2xl transition-transform duration-500 group-hover:scale-105">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.a 
                    whileHover={{ scale: 1.1 }}
                    href="#" 
                    className="w-12 h-12 bg-base rounded-full flex items-center justify-center text-primary shadow-xl"
                  >
                    <Instagram className="w-6 h-6" />
                  </motion.a>
                </div>
              </div>
              <h3 className="font-serif text-2xl text-espresso mb-1">{member.name}</h3>
              <p className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-2">{member.role}</p>
              <p className="text-accent/60 text-sm italic">{member.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
