import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Reviews() {
  const reviews = [
    {
      name: 'Mohammed Ali',
      text: 'Best taste best quality 👍 Delicious biryani. The quantity is also very satisfying for the price.',
      rating: 5,
    },
    {
      name: 'Syed Rahman',
      text: 'Famous for biryani and haleem. Shami paratha is a must-try. Highly recommended for authentic flavors.',
      rating: 5,
    },
    {
      name: 'Rahul Sharma',
      text: 'Good taste and quantity. The ambiance is decent but the food is definitely the star here. Will visit again.',
      rating: 4,
    }
  ];

  return (
    <section className="py-20 bg-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-secondary"></div>
            <span className="text-secondary font-medium uppercase tracking-widest text-sm">Testimonials</span>
            <div className="h-[1px] w-12 bg-secondary"></div>
          </motion.div>
          
          <motion.h2 
            className="font-serif text-4xl md:text-5xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            What Our Customers Say
          </motion.h2>

          <motion.div 
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} className="fill-secondary text-secondary w-6 h-6" />
              ))}
              <Star className="fill-secondary text-secondary w-6 h-6" style={{ clipPath: 'inset(0 50% 0 0)' }} />
            </div>
            <span className="text-2xl font-bold text-white ml-2">4.5</span>
            <span className="text-gray-400 ml-1">/ 5.0</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-dark-lighter p-8 rounded-2xl border border-white/5 relative group hover:border-secondary/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 text-white/5 w-16 h-16 group-hover:text-secondary/10 transition-colors" />
              
              <div className="flex mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="fill-secondary text-secondary w-4 h-4" />
                ))}
              </div>
              
              <p className="text-gray-300 font-light italic mb-6 relative z-10">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold font-serif">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <span className="text-xs text-gray-500">Local Guide</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
