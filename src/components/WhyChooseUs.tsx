import { motion } from 'motion/react';
import { MousePointerClick, ShieldCheck, UserCheck, BarChart3 } from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: <MousePointerClick className="w-8 h-8" />,
      title: "Book Online 24/7",
      description: "Schedule your luxury experience anytime with our seamless online booking platform. Real-time availability at your fingertips."
    },
    {
      icon: <ShieldCheck className="w-8 h-8" />,
      title: "Secure Deposits",
      description: "Protecting your time and ours with a secured payment system. No more messy cancellations or administrative stress."
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Client-First Database",
      description: "We value your loyalty. Enjoy personalized treatments tracked carefully in our exclusive client database."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Built-in Luxury Marketing",
      description: "Exclusive access to curated beauty tips, seasonal events, and personalized loyalty rewards designed just for you."
    }
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="section-subtitle">Excellence in Every Detail</span>
          <h2 className="section-title">Elevating Your Beauty Experience</h2>
          <p className="text-accent/80 font-medium leading-relaxed">
            At Velvet Rose Studio, we merge sophisticated technology with traditional beauty rituals to provide a seamless, high-end experience from the moment you book.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 bg-base rounded-3xl border border-primary/5 hover:border-primary/20 transition-all hover:shadow-2xl"
            >
              <div className="w-16 h-16 bg-secondary flex items-center justify-center rounded-2xl text-primary mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif mb-4 text-espresso">{feature.title}</h3>
              <p className="text-accent/70 text-sm leading-relaxed leading-extra-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
