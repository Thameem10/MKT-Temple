import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, Clock, IndianRupee, User, MapPin, Download, Filter } from 'lucide-react';

interface Booking {
  id: string;
  service: string;
  tamilService: string;
  devotee: {
    name: string;
    phone: string;
    email: string;
  };
  date: string;
  time: string;
  location: string;
  amount: number;
  status: 'completed' | 'cancelled' | 'no-show';
  priest: string;
  reference: string;
  paymentMethod: string;
}

export function AdminBookings() {
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'B001',
      service: 'Archana Service',
      tamilService: 'அர்ச்சனை சேவை',
      devotee: {
        name: 'Ramesh Kumar',
        phone: '+91 98765 43210',
        email: 'ramesh@example.com'
      },
      date: '2025-03-20',
      time: '10:00 AM',
      location: 'Main Sanctum',
      amount: 251,
      status: 'completed',
      priest: 'Sri Kumar Gurukkal',
      reference: 'ARCH251',
      paymentMethod: 'Online'
    },
    {
      id: 'B002',
      service: 'Athma Shanti',
      tamilService: 'ஆத்ம சாந்தி',
      devotee: {
        name: 'Priya Singh',
        phone: '+91 98765 43211',
        email: 'priya@example.com'
      },
      date: '2025-03-15',
      time: '9:00 AM',
      location: 'Temple Hall',
      amount: 1001,
      status: 'completed',
      priest: 'Sri Venkat Gurukkal',
      reference: 'ATMA1001',
      paymentMethod: 'Cash'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.devotee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.devotee.phone.includes(searchTerm) ||
      booking.devotee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.reference.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDate = dateFilter ? booking.date === dateFilter : true;
    const matchesStatus = statusFilter === 'all' ? true : booking.status === statusFilter;
    const matchesService = serviceFilter === 'all' ? true : booking.service === serviceFilter;

    return matchesSearch && matchesDate && matchesStatus && matchesService;
  });

  const uniqueServices = Array.from(new Set(bookings.map(booking => booking.service)));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'no-show':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const exportBookings = () => {
    // In a real application, this would generate a CSV/Excel file
    alert('Exporting bookings...');
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-poppins font-bold text-gray-800 mb-2">Booking History</h1>
        <p className="text-gray-600">View and manage temple service bookings</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name, phone, email, or reference..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              >
                <option value="all">All Statuses</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
                <option value="no-show">No Show</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service</label>
              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon"
              >
                <option value="all">All Services</option>
                {uniqueServices.map(service => (
                  <option key={service} value={service}>{service}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={exportBookings}
              className="flex items-center gap-2 px-4 py-2 bg-maroon text-white rounded-lg hover:bg-maroon/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export Data
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Booking Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Devotee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-medium text-gray-900">#{booking.reference}</div>
                      <div className="text-gray-500">{booking.priest}</div>
                      <div className="flex items-center gap-1 text-gray-500">
                        <MapPin className="w-4 h-4" />
                        {booking.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-medium text-gray-900">{booking.service}</div>
                      <div className="tamil-text text-maroon">{booking.tamilService}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-medium text-gray-900">{booking.devotee.name}</div>
                      <div className="text-gray-500">{booking.devotee.phone}</div>
                      <div className="text-gray-500">{booking.devotee.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="flex items-center gap-1 text-gray-900">
                        <Calendar className="w-4 h-4" />
                        {new Date(booking.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1 text-gray-500 mt-1">
                        <Clock className="w-4 h-4" />
                        {booking.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="flex items-center gap-1 font-medium text-gray-900">
                        <IndianRupee className="w-4 h-4" />
                        {booking.amount}
                      </div>
                      <div className="text-gray-500">{booking.paymentMethod}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}