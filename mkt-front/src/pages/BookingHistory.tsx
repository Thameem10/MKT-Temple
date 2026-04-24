import React from 'react';
import { motion } from 'framer-motion';
import { History, Calendar, Clock, MapPin } from 'lucide-react';

interface HistoryItem {
  id: string;
  service: string;
  date: string;
  time: string;
  location: string;
  amount: number;
}

export function BookingHistory() {
  const history: HistoryItem[] = [
    {
      id: 'H001',
      service: 'Archana Service',
      date: '2025-02-15',
      time: '9:00 AM',
      location: 'Main Sanctum',
      amount: 251
    },
    {
      id: 'H002',
      service: 'Special Abhishekam',
      date: '2025-01-20',
      time: '8:00 AM',
      location: 'Main Temple',
      amount: 1001
    }
  ];

  return (
    <section className="pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-poppins font-bold text-brown mb-4">Booking History</h1>
          <p className="text-lg text-brown/80">View your past temple services</p>
        </motion.div>

        <div className="space-y-6">
          {history.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-poppins font-bold text-brown mb-2">{item.service}</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-brown/70">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-brown/70">
                      <Clock className="w-4 h-4" />
                      <span>{item.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-brown/70">
                      <MapPin className="w-4 h-4" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-poppins font-bold text-brown">₹{item.amount}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {history.length === 0 && (
          <div className="text-center py-12">
            <History className="w-16 h-16 text-maroon/30 mx-auto mb-4" />
            <h3 className="text-xl font-poppins font-bold text-brown mb-2">
              No booking history
            </h3>
            <p className="text-brown/60">
              You haven't booked any temple services yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}