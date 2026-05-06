import { motion } from 'motion/react';
import { Star, MessageCircle } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    {
      name: "Sophia Martinez",
      role: "Luxury Client",
      quote: "The best lash experience I've ever had in LA. The atmosphere is so peaceful and my lashes lasted over 4 weeks without any issues!",
      rating: 5
    },
    {
      name: "Emily Chen",
      role: "Regular Member",
      quote: "Velvet Rose Studio is my go-to for everything. Their nail art is literal perfection and the skincare treatments have changed my life.",
      rating: 5
    },
    {
      name: "Isabella V.",
      role: "Bridal Client",
      quote: "They did my brows and nails for my wedding. The attention to detail is unmatched. I felt so confident on my big day thanks to them.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-base">
      <div className="container mx-auto px-4">
        <span className="section-subtitle">Real Results</span>
        <h2 className="section-title">What Our Clients Say</h2>
        
        <div className="flex flex-center justify-center gap-2 mb-16">
          <Star className="w-5 h-5 text-highlight fill-highlight" />
          <Star className="w-5 h-5 text-highlight fill-highlight" />
          <Star className="w-5 h-5 text-highlight fill-highlight" />
          <Star className="w-5 h-5 text-highlight fill-highlight" />
          <Star className="w-5 h-5 text-highlight fill-highlight" />
          <span className="ml-2 font-medium text-espresso">4.9/5 on Google Reviews</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-secondary/40 p-10 rounded-[32px] border border-primary/5 hover:shadow-xl transition-all relative group"
            >
              <MessageCircle className="absolute top-8 right-8 w-12 h-12 text-primary/10 group-hover:text-primary/20 transition-colors" />
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-highlight fill-highlight" />
                ))}
              </div>
              <p className="text-espresso/80 font-serif italic text-lg mb-8 leading-relaxed">
                "{review.quote}"
              </p>
              <div>
                <h4 className="font-bold text-espresso">{review.name}</h4>
                <p className="text-sm text-accent/60 uppercase tracking-widest">{review.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
            View all 500+ Google Reviews <span>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
};
