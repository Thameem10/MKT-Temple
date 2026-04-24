import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, ChevronRight, IndianRupee, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';

interface Booking {
  id: string;
  service: string;
  tamilService: string;
  date: string;
  time: string;
  location: string;
  amount: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  priest?: string;
  bookingDate: string;
  notes?: string;
  reference: string;
}

export function MyBookings() {
  const bookings: Booking[] = [
    {
      id: 'B001',
      service: 'Archana Service',
      tamilService: 'அர்ச்சனை சேவை',
      date: '2025-03-20',
      time: '10:00 AM',
      location: 'Main Sanctum',
      amount: 251,
      status: 'upcoming',
      priest: 'Sri Kumar Gurukkal',
      bookingDate: '2025-03-15',
      reference: 'ARCH251',
      notes: 'Please arrive 15 minutes before the scheduled time'
    },
    {
      id: 'B002',
      service: 'Special Abhishekam',
      tamilService: 'சிறப்பு அபிஷேகம்',
      date: '2025-03-25',
      time: '8:00 AM',
      location: 'Main Temple',
      amount: 1001,
      status: 'upcoming',
      priest: 'Sri Venkat Gurukkal',
      bookingDate: '2025-03-16',
      reference: 'ABHI1001',
      notes: 'Special abhishekam with panchamritham'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-600';
      case 'completed':
        return 'bg-green-100 text-green-600';
      case 'cancelled':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming':
        return AlertCircle;
      case 'completed':
        return CheckCircle2;
      case 'cancelled':
        return XCircle;
      default:
        return AlertCircle;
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
          <h1 className="text-3xl font-poppins font-bold text-brown mb-4">My Bookings</h1>
          <p className="text-lg text-brown/80">View and manage your upcoming temple services</p>
        </motion.div>

        <div className="space-y-8">
          {bookings.map((booking, index) => {
            const StatusIcon = getStatusIcon(booking.status);
            return (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6 border-b border-brown/10">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-poppins font-bold text-brown mb-1">
                        {booking.service}
                      </h3>
                      <p className="tamil-text text-lg text-maroon">
                        {booking.tamilService}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1.5 ${getStatusColor(booking.status)}`}>
                        <StatusIcon className="w-4 h-4" />
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </span>
                      <button className="w-8 h-8 rounded-full bg-maroon/5 flex items-center justify-center text-maroon hover:bg-maroon/10 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-brown/70">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(booking.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-brown/70">
                        <Clock className="w-4 h-4" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-brown/70">
                        <MapPin className="w-4 h-4" />
                        <span>{booking.location}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-brown font-medium">Priest</p>
                      <p className="text-brown/70">{booking.priest}</p>
                      <div className="flex items-center gap-2 text-maroon font-medium">
                        <IndianRupee className="w-4 h-4" />
                        <span>₹{booking.amount}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-brown font-medium">Booking Details</p>
                      <p className="text-brown/70">Booked on: {new Date(booking.bookingDate).toLocaleDateString()}</p>
                      <p className="text-brown/70">Reference: {booking.reference}</p>
                    </div>

                    {booking.notes && (
                      <div className="space-y-2">
                        <p className="text-brown font-medium">Special Instructions</p>
                        <p className="text-brown/70">{booking.notes}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 py-4 bg-cream/50 flex justify-end">
                  <div className="flex gap-3">
                    {booking.status === 'upcoming' && (
                      <>
                        <button className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          Cancel Booking
                        </button>
                        <button className="px-4 py-2 bg-maroon text-white rounded-lg hover:bg-maroon/90 transition-colors">
                          Reschedule
                        </button>
                      </>
                    )}
                    <button className="px-4 py-2 border-2 border-maroon text-maroon rounded-lg hover:bg-maroon/5 transition-colors">
                      Download Receipt
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {bookings.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-maroon/30 mx-auto mb-4" />
            <h3 className="text-xl font-poppins font-bold text-brown mb-2">
              No upcoming bookings
            </h3>
            <p className="text-brown/60">
              You don't have any upcoming temple services booked.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}