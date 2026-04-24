import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Heart, History, Bell, ChevronRight } from 'lucide-react';

interface DashboardCard {
  title: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  link: string;
}

export function Dashboard() {
  const cards: DashboardCard[] = [
    {
      title: 'Upcoming Bookings',
      value: 2,
      description: 'View your upcoming temple services',
      icon: Calendar,
      link: '/bookings'
    },
    {
      title: 'Recent Donations',
      value: '₹5,001',
      description: 'Track your recent contributions',
      icon: Heart,
      link: '/donations'
    },
    {
      title: 'Past Services',
      value: 12,
      description: 'View your booking history',
      icon: History,
      link: '/history'
    },
    {
      title: 'New Notifications',
      value: 3,
      description: 'Check temple updates and alerts',
      icon: Bell,
      link: '/notifications'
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
          <h1 className="text-3xl font-poppins font-bold text-brown mb-4">Welcome, Devotee</h1>
          <p className="text-lg text-brown/80">Manage your temple services and activities</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-maroon/10 rounded-lg flex items-center justify-center">
                  <card.icon className="w-6 h-6 text-maroon" />
                </div>
                <Link
                  to={card.link}
                  className="text-maroon hover:text-maroon/80 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </div>
              <h3 className="font-poppins font-bold text-xl text-brown mb-1">{card.value}</h3>
              <p className="text-brown/80 font-medium mb-1">{card.title}</p>
              <p className="text-sm text-brown/60">{card.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-poppins font-bold text-brown mb-6">Recent Activities</h2>
            <div className="space-y-4">
              {[
                { date: '2025-03-15', activity: 'Booked Archana Service' },
                { date: '2025-03-10', activity: 'Made donation of ₹1,001' },
                { date: '2025-03-05', activity: 'Attended Thai Pongal celebration' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-cream rounded-lg">
                  <div className="w-2 h-2 bg-maroon rounded-full"></div>
                  <div>
                    <p className="text-brown font-medium">{activity.activity}</p>
                    <p className="text-sm text-brown/60">{new Date(activity.date).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-poppins font-bold text-brown mb-6">Upcoming Events</h2>
            <div className="space-y-4">
              {[
                { date: '2025-04-14', event: 'Tamil New Year Celebrations', time: '6:00 AM' },
                { date: '2025-04-21', event: 'Monthly Abhishekam', time: '8:00 AM' },
                { date: '2025-05-01', event: 'Special Puja', time: '7:00 AM' }
              ].map((event, index) => (
                <div key={index} className="flex items-center gap-4 p-3 bg-cream rounded-lg">
                  <div className="w-12 text-center">
                    <p className="text-maroon font-bold">{new Date(event.date).getDate()}</p>
                    <p className="text-xs text-brown/60">{new Date(event.date).toLocaleString('default', { month: 'short' })}</p>
                  </div>
                  <div>
                    <p className="text-brown font-medium">{event.event}</p>
                    <p className="text-sm text-brown/60">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}