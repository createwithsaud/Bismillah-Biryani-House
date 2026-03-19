import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-dark relative scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-secondary"></div>
            <span className="text-secondary font-medium uppercase tracking-widest text-sm">Visit Us</span>
            <div className="h-[1px] w-12 bg-secondary"></div>
          </motion.div>
          
          <motion.h2 
            className="font-serif text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Location & Contact
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-dark-lighter rounded-3xl overflow-hidden border border-white/5">
          
          {/* Contact Info */}
          <motion.div 
            className="p-8 md:p-12 flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-serif font-bold text-white mb-8">Get in Touch</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Address</h4>
                  <p className="text-gray-400 font-light leading-relaxed">
                    7FWH+CC5, Opposite Red Rose Bakery,<br />
                    Osmania Restaurant and Bakery Lane,<br />
                    Venkatapur Road, Shaheen Nagar,<br />
                    Habeeb Colony, Hyderabad, Telangana 500005
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                  <Phone className="text-secondary" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Phone</h4>
                  <a href="tel:09885658162" className="text-gray-400 font-light hover:text-secondary transition-colors text-xl">
                    098856 58162
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Timings</h4>
                  <p className="text-gray-400 font-light">
                    Open Daily<br />
                    Closes at 12:30 AM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a 
                href="https://maps.google.com/?q=Bismillah+Biryani+House+Shaheen+Nagar+Hyderabad" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-secondary hover:bg-secondary-light text-dark font-bold py-3 px-6 rounded-full transition-colors"
              >
                <Navigation size={18} />
                Get Directions
              </a>
              <a 
                href="tel:09885658162" 
                className="flex items-center justify-center gap-2 bg-transparent border border-white/20 hover:border-white text-white font-bold py-3 px-6 rounded-full transition-colors"
              >
                <Phone size={18} />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            className="h-[400px] lg:h-auto min-h-[400px] w-full bg-gray-800"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3809.053676814782!2d78.48714397493297!3d17.31305598356191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba26655555555%3A0x123456789abcdef!2sBismillah%20Biryani%20House!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Bismillah Biryani House Location"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
