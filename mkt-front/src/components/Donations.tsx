import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Gift, Bot as Lotus, Flower, IndianRupee } from 'lucide-react';

interface DonationCategory {
  id: string;
  title: string;
  tamilTitle: string;
  description: string;
  icon: React.ElementType;
  amounts: number[];
}

export function Donations() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedAmount, setSelectedAmount] = useState<number>(0);

  const categories: DonationCategory[] = [
    {
      id: 'annadanam',
      title: 'Annadanam',
      tamilTitle: 'அன்னதானம்',
      description: 'Provide food for devotees',
      icon: Gift,
      amounts: [501, 1001, 2001, 5001]
    },
    {
      id: 'puja',
      title: 'Special Puja',
      tamilTitle: 'சிறப்பு பூஜை',
      description: 'Sponsor temple rituals',
      icon: Lotus,
      amounts: [1001, 2001, 5001, 10001]
    },
    {
      id: 'maintenance',
      title: 'Temple Maintenance',
      tamilTitle: 'கோயில் பராமரிப்பு',
      description: 'Support temple upkeep',
      icon: Flower,
      amounts: [1001, 2001, 5001, 10001]
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle donation submission
    console.log('Donation:', {
      category: selectedCategory,
      amount: customAmount || selectedAmount
    });
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <Heart className="w-8 h-8 text-maroon" />
            <h2 className="text-3xl font-poppins font-bold text-brown">Make a Donation</h2>
          </motion.div>
          <p className="text-lg text-brown/80">Support our temple's activities and services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`p-8 rounded-2xl cursor-pointer transition-all transform hover:shadow-2xl ${
                selectedCategory === category.id
                  ? 'bg-maroon text-white shadow-xl shadow-maroon/20 ring-2 ring-gold'
                  : 'bg-white shadow-lg hover:shadow-maroon/10'
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className={`w-16 h-16 rounded-2xl ${
                selectedCategory === category.id ? 'bg-white/10' : 'bg-maroon/5'
              } flex items-center justify-center mb-6`}>
                <category.icon className={`w-8 h-8 ${
                  selectedCategory === category.id ? 'text-gold' : 'text-maroon'
                }`} />
              </div>
              <h3 className="text-2xl font-poppins font-bold mb-2">{category.title}</h3>
              <p className="tamil-text text-lg mb-3">{category.tamilTitle}</p>
              <p className={selectedCategory === category.id ? 'text-white/80' : 'text-brown/80'}>
                {category.description}
              </p>
            </motion.div>
          ))}
        </div>

        {selectedCategory && (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto bg-cream p-8 rounded-2xl shadow-xl"
            onSubmit={handleSubmit}
          >
            <h3 className="text-2xl font-poppins font-bold text-brown mb-6">Select Amount</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {categories
                .find(c => c.id === selectedCategory)
                ?.amounts.map((amount) => (
                  <motion.button
                    key={amount}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-xl text-center transition-all shadow-lg ${
                      selectedAmount === amount
                        ? 'bg-maroon text-white shadow-maroon/20'
                        : 'bg-white hover:bg-maroon/5 shadow-maroon/10'
                    }`}
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount('');
                    }}
                  >
                    <span className="font-poppins font-bold">₹{amount}</span>
                  </motion.button>
                ))}
            </div>

            <div className="mb-6">
              <label className="block text-brown font-medium mb-2">
                Or enter custom amount
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/60 w-5 h-5" />
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(0);
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-xl shadow-lg border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                  placeholder="Enter amount"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-brown font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-xl shadow-lg border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                />
              </div>
              <div>
                <label className="block text-brown font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-xl shadow-lg border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-brown font-medium mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                required
                className="w-full px-4 py-3 rounded-xl shadow-lg border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-maroon text-white py-4 rounded-xl font-bold shadow-xl hover:shadow-2xl hover:bg-maroon/90 transition-all"
            >
              Proceed to Pay
            </motion.button>

            <p className="text-center text-sm text-brown/60 mt-6">
              Your donation is tax deductible under Section 80G
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}