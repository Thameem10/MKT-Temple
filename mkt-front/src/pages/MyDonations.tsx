import React from 'react';
import { motion } from 'framer-motion';
import { Heart, IndianRupee, Calendar, ChevronRight } from 'lucide-react';

interface Donation {
  id: string;
  amount: number;
  purpose: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
}

export function MyDonations() {
  const donations: Donation[] = [
    {
      id: 'D001',
      amount: 5001,
      purpose: 'Annadanam',
      date: '2025-03-10',
      status: 'completed'
    },
    {
      id: 'D002',
      amount: 1001,
      purpose: 'Temple Maintenance',
      date: '2025-02-15',
      status: 'completed'
    }
  ];

  const totalDonations = donations.reduce((total, donation) => total + donation.amount, 0);

  return (
    <section className="pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-poppins font-bold text-brown mb-4">My Donations</h1>
          <p className="text-lg text-brown/80">Track your contributions to the temple</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-maroon text-white rounded-xl shadow-lg p-8 mb-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-poppins font-bold">Total Contributions</h2>
              <p className="text-white/80">Your lifetime donations to the temple</p>
            </div>
          </div>
          <div className="text-4xl font-poppins font-bold mb-2">₹{totalDonations}</div>
          <p className="text-white/80">Thank you for your generous support</p>
        </motion.div>

        <div className="space-y-6">
          {donations.map((donation, index) => (
            <motion.div
              key={donation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <IndianRupee className="w-5 h-5 text-maroon" />
                    <span className="text-xl font-poppins font-bold text-brown">₹{donation.amount}</span>
                  </div>
                  <p className="text-brown/80 font-medium mb-2">{donation.purpose}</p>
                  <div className="flex items-center gap-2 text-brown/60">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(donation.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    donation.status === 'completed'
                      ? 'bg-green-100 text-green-600'
                      : donation.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-600'
                      : 'bg-red-100 text-red-600'
                  }`}>
                    {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                  </span>
                  <button className="text-maroon hover:text-maroon/80 transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {donations.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-maroon/30 mx-auto mb-4" />
            <h3 className="text-xl font-poppins font-bold text-brown mb-2">
              No donations yet
            </h3>
            <p className="text-brown/60">
              You haven't made any donations to the temple yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}