import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Calendar, Gift, Star } from 'lucide-react';

interface Notification {
  id: string;
  type: 'event' | 'booking' | 'donation' | 'general';
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export function Notifications() {
  const notifications: Notification[] = [
    {
      id: 'N001',
      type: 'event',
      title: 'Upcoming Event: Tamil New Year',
      message: 'Join us for Tamil New Year celebrations on April 14, 2025',
      date: '2025-03-15',
      read: false
    },
    {
      id: 'N002',
      type: 'booking',
      title: 'Booking Confirmation',
      message: 'Your Archana service booking for March 20, 2025 is confirmed',
      date: '2025-03-14',
      read: false
    },
    {
      id: 'N003',
      type: 'donation',
      title: 'Donation Receipt',
      message: 'Thank you for your generous donation of ₹5,001',
      date: '2025-03-10',
      read: true
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'event':
        return Calendar;
      case 'booking':
        return Star;
      case 'donation':
        return Gift;
      default:
        return Bell;
    }
  };

  return (
    <section className="pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-poppins font-bold text-brown mb-4">Notifications</h1>
          <p className="text-lg text-brown/80">Stay updated with temple activities and your services</p>
        </motion.div>

        <div className="space-y-6">
          {notifications.map((notification, index) => {
            const Icon = getIcon(notification.type);
            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-xl shadow-lg p-6 ${
                  !notification.read ? 'border-l-4 border-maroon' : ''
                }`}
              >
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    !notification.read ? 'bg-maroon/10' : 'bg-brown/5'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      !notification.read ? 'text-maroon' : 'text-brown/40'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className={`font-poppins font-bold ${
                        !notification.read ? 'text-brown' : 'text-brown/60'
                      }`}>
                        {notification.title}
                      </h3>
                      <span className="text-sm text-brown/60">
                        {new Date(notification.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className={`mt-1 ${
                      !notification.read ? 'text-brown/80' : 'text-brown/60'
                    }`}>
                      {notification.message}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-maroon/30 mx-auto mb-4" />
            <h3 className="text-xl font-poppins font-bold text-brown mb-2">
              No notifications
            </h3>
            <p className="text-brown/60">
              You don't have any notifications at the moment.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}