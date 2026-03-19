import { motion } from 'motion/react';
import { Utensils, ShoppingBag, Bike } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Utensils size={40} className="text-secondary" />,
      title: 'Dine-in',
      description: 'Enjoy our warm, welcoming ambiance with your family and friends.'
    },
    {
      icon: <ShoppingBag size={40} className="text-secondary" />,
      title: 'Takeaway',
      description: 'Grab your favorite biryani on the go. Fast and securely packed.'
    },
    {
      icon: <Bike size={40} className="text-secondary" />,
      title: 'No-contact Delivery',
      description: 'Safe and hygienic delivery straight to your doorstep.'
    }
  ];

  return (
    <section className="py-20 bg-dark-lighter border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col items-center text-center p-8 rounded-2xl bg-dark border border-white/5 hover:border-primary/30 transition-all group"
            >
              <div className="w-20 h-20 rounded-full bg-dark-lighter flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 font-light">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
