import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-espresso text-base pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-serif text-3xl mb-4 italic">Velvet Rose <span className="block text-sm uppercase tracking-[0.4em] mt-2 font-sans font-bold opacity-70">Studio</span></h2>
            <p className="text-secondary/60 text-sm leading-relaxed max-w-xs">
              Elevating personal beauty through premium artistry and curated experiences in the heart of Los Angeles.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:bg-primary hover:border-primary transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold uppercase tracking-widest text-xs mb-8 text-primary">Explore</h3>
            <ul className="space-y-4 text-sm text-secondary/60">
              <li><a href="#services" className="hover:text-primary transition-colors">Services Menu</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Visual Gallery</a></li>
              <li><a href="#team" className="hover:text-primary transition-colors">Our Artists</a></li>
              <li><a href="#book" className="hover:text-primary transition-colors">Online Booking</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold uppercase tracking-widest text-xs mb-8 text-primary">Visit Us</h3>
            <ul className="space-y-6 text-sm text-secondary/60">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>8421 Wilshire Blvd, <br />Beverly Hills, CA 90211</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>+1 (310) 555-0123</span>
              </li>
              <li className="flex gap-4">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary" />
                <span>concierge@velvetrose.la</span>
              </li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div className="h-64 bg-secondary/10 rounded-2xl overflow-hidden relative grayscale group cursor-pointer">
             <div className="absolute inset-0 bg-[url('https://api.placeholder.com/400x300')] bg-cover opacity-30 group-hover:opacity-50 transition-opacity" />
             <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-[10px] uppercase tracking-widest font-bold">Interactive Map</p>
             </div>
          </div>

        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] opacity-40 font-bold">
          <p>© 2026 Velvet Rose Studio Luxury Beauty. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
