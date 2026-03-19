import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-lighter pt-16 pb-8 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <a href="#home" className="flex flex-col mb-4">
              <span className="font-serif text-3xl font-bold text-secondary">
                Bismillah
              </span>
              <span className="text-xs tracking-widest uppercase text-gray-300">Biryani House</span>
            </a>
            <p className="text-gray-400 font-light max-w-xs">
              Authentic Hyderabadi Biryani & Haleem. Experience the rich, royal flavors of Hyderabad.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold text-lg mb-6 font-serif">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="#menu" className="text-gray-400 hover:text-secondary transition-colors">Menu</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-secondary transition-colors">Gallery</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="text-white font-bold text-lg mb-6 font-serif">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-secondary hover:text-dark transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-secondary hover:text-dark transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-secondary hover:text-dark transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Bismillah Biryani House. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Designed with ❤️ for Food Lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
