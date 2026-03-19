import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark-lighter relative scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1788&auto=format&fit=crop"
                alt="Chef preparing Biryani"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <motion.div 
              className="absolute -bottom-6 -right-6 md:bottom-10 md:-right-10 bg-dark border border-white/10 p-6 rounded-2xl shadow-2xl"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Star className="fill-secondary text-secondary" size={24} />
                <span className="text-3xl font-bold text-white">4.5</span>
              </div>
              <p className="text-gray-400 text-sm">Based on 60+ Reviews</p>
              <div className="mt-3 flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    alt="Reviewer" 
                    className="w-8 h-8 rounded-full border-2 border-dark"
                  />
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-dark bg-primary flex items-center justify-center text-xs font-bold">
                  +
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-12 bg-secondary"></div>
              <span className="text-secondary font-medium uppercase tracking-widest text-sm">Our Story</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              A Legacy of <span className="text-primary-light">Authentic</span> Flavors
            </h2>
            
            <div className="space-y-6 text-gray-300 text-lg font-light">
              <p>
                Located in the heart of Shaheen Nagar, Bismillah Biryani House is renowned for serving the most delicious and authentic Hyderabadi Biryani and Haleem.
              </p>
              <p>
                We are incredibly popular among locals for our uncompromising taste and generous quantity. Every dish is prepared with traditional recipes passed down through generations, using premium spices and the freshest ingredients.
              </p>
              <p>
                Experience premium dining quality with our affordable pricing (₹200–₹400 per person). Whether you're craving a spicy Chilli Chicken or a sweet Shahi Tukda, we promise a culinary journey you won't forget.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-bold text-xl mb-2">Affordable</h4>
                <p className="text-gray-400 text-sm">₹200–₹400 per person</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-xl mb-2">Late Night</h4>
                <p className="text-gray-400 text-sm">Open daily until 12:30 AM</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
