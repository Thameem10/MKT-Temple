import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Users, Bell, Bot as Temple } from 'lucide-react';
import { Link } from 'react-router-dom';

export function QuickAccess() {
  const items = [
    { icon: Camera, title: 'Photo Gallery', link: '/gallery' },
    { icon: Users, title: 'About Us', link: '/about' },
    { icon: Bell, title: 'Latest Updates', link: '/events' },
    { icon: Temple, title: 'Temple History', link: '/about' },
  ];

  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <Link to={item.link} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition cursor-pointer group"
              >
                <item.icon className="w-12 h-12 mx-auto mb-4 text-maroon group-hover:scale-110 transition-transform" />
                <h3 className="font-poppins font-bold text-lg text-brown group-hover:text-maroon transition-colors">
                  {item.title}
                </h3>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}