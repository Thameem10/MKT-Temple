import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Star, Users, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  attendees: number;
  category: 'Festival' | 'Cultural' | 'Special Puja';
  image: string;
}

export function Events() {
  const events: Event[] = [
    {
      id: 'thai-pongal-2025',
      title: "Thai Pongal Celebration",
      date: "2025-01-15",
      time: "6:00 AM - 12:00 PM",
      location: "Main Temple Hall",
      description: "Annual harvest festival celebrating the Sun God with special pujas and cultural programs.",
      attendees: 500,
      category: "Festival",
      image: "/assets/images/01.jpg"
    },
    {
      id: 'maha-shivaratri-2025',
      title: "Maha Shivaratri",
      date: "2025-02-13",
      time: "6:00 PM - 6:00 AM",
      location: "Main Sanctum",
      description: "The great night of Shiva with continuous abhishekams and bhajans.",
      attendees: 1000,
      category: "Festival",
      image: "/assets/images/02.jpg"
    },
    {
      id: 'dance-performance-2025',
      title: "Classical Dance Performance",
      date: "2025-03-01",
      time: "5:00 PM - 7:00 PM",
      location: "Temple Auditorium",
      description: "Bharatanatyam performance by renowned artists showcasing divine stories through classical dance.",
      attendees: 200,
      category: "Cultural",
      image: "/assets/images/03.jpg"
    }
  ];

  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-poppins font-bold text-brown mb-4">Temple Events</h1>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Join us for various spiritual and cultural events throughout the year.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-maroon/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {event.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h2 className="text-xl font-poppins font-bold text-brown mb-2">{event.title}</h2>
                <p className="text-brown/80 mb-4 line-clamp-2">{event.description}</p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-brown/70">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                  </div>
                  <div className="flex items-center gap-2 text-brown/70">
                    <Star className="w-4 h-4" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-brown/70">
                    <MapPin className="w-4 h-4" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-brown/70">
                    <Users className="w-4 h-4" />
                    <span>{event.attendees}+ expected</span>
                  </div>
                </div>

                <Link
                  to={`/events/${event.id}`}
                  className="inline-flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors font-medium"
                >
                  View More Details
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}