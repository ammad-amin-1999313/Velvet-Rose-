import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const services = [
  {
    title: "Lash Extensions",
    price: "From $85",
    image: "https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&q=80&w=800",
    category: "Lashes"
  },
  {
    title: "Nail Art & Gel",
    price: "From $45",
    image: "https://images.unsplash.com/photo-1604654894610-df4906687103?auto=format&fit=crop&q=80&w=800",
    category: "Nails"
  },
  {
    title: "Brow Lamination",
    price: "From $65",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f80d91f1?auto=format&fit=crop&q=80&w=800",
    category: "Brows"
  },
  {
    title: "Facials & Skincare",
    price: "From $120",
    image: "https://images.unsplash.com/photo-1570172619245-711f8ad15070?auto=format&fit=crop&q=80&w=800",
    category: "Skincare"
  },
  {
    title: "Hair Treatments",
    price: "From $95",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    category: "Hair"
  },
  {
    title: "Massage & Wellness",
    price: "From $110",
    image: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=800",
    category: "Body"
  }
];

export const ServicesGrid = () => {
  return (
    <section id="services" className="py-24 bg-base">
      <div className="container mx-auto px-4">
        <span className="section-subtitle">Exquisite Care</span>
        <h2 className="section-title">Our Signature Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end border-0 group-hover:border-[4px] border-highlight/30 transition-all duration-300">
                <span className="text-secondary/80 text-sm font-medium mb-1">{service.category}</span>
                <h3 className="text-white text-2xl font-serif mb-4">{service.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-highlight font-medium text-lg">{service.price}</span>
                  <button className="bg-white/10 backdrop-blur-md p-3 rounded-full text-white border border-white/20 group-hover:bg-primary group-hover:border-primary transition-all">
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
