import React from 'react';
import { motion } from 'framer-motion';
import { Bot as Lotus } from 'lucide-react';

interface DeityImage {
  url: string;
  name: string;
  description: string;
}

export function Deities() {
  const deities: DeityImage[] = [
    {
      url: "/assets/images/01.jpg",
      name: "Lord Shiva",
      description: "The main deity of our temple, Sri Manmatha Karuneshvarar"
    },
    {
      url: "/assets/images/02.jpg",
      name: "Goddess Parvati",
      description: "The divine consort, embodiment of devotion and strength"
    },
    {
      url: "/assets/images/03.jpg",
      name: "Lord Ganesha",
      description: "The remover of obstacles and lord of beginnings"
    },
    {
      url: "/assets/images/04.jpg",
      name: "Lord Murugan",
      description: "The divine protector and god of Tamil people"
    },
    {
      url: "/assets/images/05.jpg",
      name: "Navagrahas",
      description: "The nine celestial bodies of Hindu astronomy"
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-cream to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <Lotus className="w-8 h-8 text-maroon" />
            <h2 className="text-3xl font-poppins font-bold text-brown">Temple Deities</h2>
          </motion.div>
          <p className="text-lg text-brown/80">Divine presences blessing our temple</p>
        </div>

        <div className="relative">
          {/* Main large image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-[16/9] rounded-xl overflow-hidden shadow-2xl mb-12"
          >
            <img
              src={deities[0].url}
              alt={deities[0].name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8">
              <div className="text-white">
                <h3 className="text-2xl font-poppins font-bold mb-2">{deities[0].name}</h3>
                <p className="text-white/80">{deities[0].description}</p>
              </div>
            </div>
          </motion.div>

          {/* Scrolling gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deities.slice(1).map((deity, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative aspect-square rounded-lg overflow-hidden shadow-lg cursor-pointer"
              >
                <img
                  src={deity.url}
                  alt={deity.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-poppins font-bold mb-1">{deity.name}</h3>
                    <p className="text-sm text-white/80">{deity.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}