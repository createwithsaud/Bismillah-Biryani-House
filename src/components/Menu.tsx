import { motion } from 'motion/react';

const menuItems = [
  {
    name: 'Chicken Biryani (Regular)',
    category: 'Main Course',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1000&auto=format&fit=crop',
    description: 'Aromatic basmati rice cooked with tender chicken and secret spices.'
  },
  {
    name: 'Chilli Chicken',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=1000&auto=format&fit=crop',
    description: 'Spicy, tangy, and crispy chicken tossed in a fiery sauce.'
  },
  {
    name: 'Malai Qurbani',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1000&auto=format&fit=crop',
    description: 'Rich apricot dessert topped with fresh, thick cream.'
  },
  {
    name: 'Qurbani with Tin Fruit',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1000&auto=format&fit=crop',
    description: 'Classic Qubani ka Meetha served with assorted canned fruits.'
  },
  {
    name: 'Arabian Dessert',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?q=80&w=1000&auto=format&fit=crop',
    description: 'A special middle-eastern sweet delight.'
  },
  {
    name: 'Shahi Tukda',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?q=80&w=1000&auto=format&fit=crop',
    description: 'Royal bread pudding with saffron, cardamom, and nuts.'
  },
  {
    name: 'Fruit Salad with Cream',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1564093497595-593b96d80180?q=80&w=1000&auto=format&fit=crop',
    description: 'Fresh seasonal fruits mixed with rich, sweet cream.'
  },
  {
    name: 'Green Salad',
    category: 'Accompaniment',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1000&auto=format&fit=crop',
    description: 'Freshly sliced cucumbers, onions, tomatoes, and carrots.'
  }
];

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-dark relative scroll-mt-20">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-[1px] w-12 bg-secondary"></div>
            <span className="text-secondary font-medium uppercase tracking-widest text-sm">Discover</span>
            <div className="h-[1px] w-12 bg-secondary"></div>
          </motion.div>
          
          <motion.h2 
            className="font-serif text-4xl md:text-5xl font-bold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Menu Highlights
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden bg-dark-lighter border border-white/5 hover:border-secondary/30 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-80"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-xs font-medium text-secondary mb-1 block">{item.category}</span>
                <h3 className="text-xl font-bold text-white mb-2 font-serif">{item.name}</h3>
                <p className="text-sm text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <a
            href="https://wa.me/919885658162"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-all shadow-[0_0_20px_rgba(139,0,0,0.3)] hover:shadow-[0_0_30px_rgba(139,0,0,0.5)]"
          >
            Order Full Menu on WhatsApp
          </a>
        </motion.div>

      </div>
    </section>
  );
}
