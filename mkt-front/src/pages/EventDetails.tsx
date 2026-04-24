import React from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Star, Users, MapPin, ArrowLeft, Share2, Download } from 'lucide-react';

export function EventDetails() {
  const { id } = useParams();
  
  // In a real application, this would be fetched from an API
  const event = {
    id: 'thai-pongal-2025',
    title: "Thai Pongal Celebration",
    date: "2025-01-15",
    time: "6:00 AM - 12:00 PM",
    location: "Main Temple Hall",
    description: "Annual harvest festival celebrating the Sun God with special pujas and cultural programs. Join us for this auspicious celebration that marks the beginning of the Tamil month Thai. The event includes special abhishekam, cultural performances, and community feast.",
    attendees: 500,
    category: "Festival",
    image: "/assets/images/about.jpg",
    schedule: [
      { time: "6:00 AM", activity: "Temple Opens" },
      { time: "6:30 AM", activity: "Special Abhishekam" },
      { time: "8:00 AM", activity: "Pongal Preparation" },
      { time: "9:30 AM", activity: "Cultural Programs" },
      { time: "11:00 AM", activity: "Maha Aarti" },
      { time: "12:00 PM", activity: "Prasad Distribution" }
    ],
    additionalInfo: "Please arrive 15 minutes before the scheduled time. Traditional dress is appreciated."
  };

  if (!event) {
    return (
      <div className="pt-24 md:pt-32 pb-16 text-center">
        <p>Event not found</p>
      </div>
    );
  }

  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 text-maroon hover:text-maroon/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Events
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="relative aspect-video">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-maroon/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h1 className="text-3xl font-poppins font-bold text-brown mb-4">{event.title}</h1>
                <p className="text-brown/80 mb-6">{event.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-cream p-4 rounded-lg">
                    <Calendar className="w-6 h-6 text-maroon mb-2" />
                    <div className="text-sm text-brown/70">Date</div>
                    <div className="font-medium text-brown">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                  <div className="bg-cream p-4 rounded-lg">
                    <Star className="w-6 h-6 text-maroon mb-2" />
                    <div className="text-sm text-brown/70">Time</div>
                    <div className="font-medium text-brown">{event.time}</div>
                  </div>
                  <div className="bg-cream p-4 rounded-lg">
                    <MapPin className="w-6 h-6 text-maroon mb-2" />
                    <div className="text-sm text-brown/70">Location</div>
                    <div className="font-medium text-brown">{event.location}</div>
                  </div>
                  <div className="bg-cream p-4 rounded-lg">
                    <Users className="w-6 h-6 text-maroon mb-2" />
                    <div className="text-sm text-brown/70">Attendees</div>
                    <div className="font-medium text-brown">{event.attendees}+ expected</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-xl font-poppins font-bold text-brown mb-4">Event Schedule</h2>
                  <div className="space-y-4">
                    {event.schedule.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-4 p-4 bg-cream rounded-lg"
                      >
                        <div className="font-medium text-maroon min-w-[80px]">{item.time}</div>
                        <div className="text-brown">{item.activity}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-cream p-6 rounded-lg">
                  <h2 className="text-xl font-poppins font-bold text-brown mb-2">Additional Information</h2>
                  <p className="text-brown/80">{event.additionalInfo}</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 sticky top-24"
            >
              <h2 className="text-xl font-poppins font-bold text-brown mb-6">Event Actions</h2>
              
              <div className="space-y-4">
                <button className="w-full bg-maroon text-white py-3 rounded-lg font-bold hover:bg-maroon/90 transition-colors">
                  Add to Calendar
                </button>
                
                <button className="w-full border-2 border-maroon text-maroon py-3 rounded-lg font-bold hover:bg-maroon/5 transition-colors flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share Event
                </button>

                <button className="w-full border-2 border-maroon text-maroon py-3 rounded-lg font-bold hover:bg-maroon/5 transition-colors flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Download Schedule
                </button>
              </div>

              <div className="mt-6 p-4 bg-cream rounded-lg">
                <p className="text-brown/80 text-sm">
                  For any queries about this event, please contact the temple office.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}