import { motion } from 'motion/react';
import { Star, ShieldCheck, CalendarCheck, Users, Award } from 'lucide-react';

export const TrustBar = () => {
  const items = [
    { icon: <CalendarCheck className="w-6 h-6" />, text: "Online Booking 24/7" },
    { icon: <ShieldCheck className="w-6 h-6" />, text: "Secure Deposits" },
    { icon: <Award className="w-6 h-6" />, text: "Award Winning" },
    { icon: <Users className="w-6 h-6" />, text: "Qualified Team" },
    { icon: <Star className="w-6 h-6 text-highlight fill-highlight" />, text: "1,500+ Happy Clients" },
  ];

  return (
    <section className="bg-secondary/50 py-12 border-y border-primary/10">
      <div className="container mx-auto px-4 overflow-x-auto no-scrollbar">
        <div className="flex justify-between items-center min-w-max md:min-w-0 gap-12 md:gap-4">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-espresso/80 font-medium whitespace-nowrap"
            >
              <div className="text-primary">{item.icon}</div>
              <span className="text-sm md:text-base">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
