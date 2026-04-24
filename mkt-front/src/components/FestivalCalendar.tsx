import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Star } from 'lucide-react';
import 'react-calendar/dist/Calendar.css';
import api from '../services/api';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface Festival {
  date: string;
  festival_name: string;
  description: string;
  time: string;
  location: string;
}

export function FestivalCalendar() {
  const [value, setValue] = useState<Value>(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [festivals, setFestivals] = useState<Festival[]>([]);

    const fetchCalender = async (date: Date) => {
        try {
            const newDates = new Intl.DateTimeFormat("en-CA").format(date);
            const response = await api.get(`/calender?date=${newDates}`);
            const data = response.data.data;
            // Ensure data is an array
            if (Array.isArray(data)) {
                const filteredData = data.map(({ date, festival_name, description, time, location }) => ({
                    date,
                    festival_name,
                    description,
                    time,
                    location
                }));
                setFestivals(filteredData);
            } else if (data && typeof data === "object") {
                setFestivals([data]);
            } else {
                setFestivals([]);
            }
        } catch (error) {
            console.error("Error fetching calendar data:", error);
        }
    };

  const isFestivalDate = (date: Date) => {
    if (festivals.length > 0) { 
      return festivals.some(festival => 
        new Date(festival.date).toDateString() === date.toDateString()
      );
    }
  };

  const handleDateChange = (value: Value) => {
    setValue(value);
    if (value instanceof Date) {
      setSelectedDate(value);
    }
  };

  useEffect(() => {
      fetchCalender(selectedDate);
  }, [selectedDate]);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <CalendarIcon className="w-8 h-8 text-maroon" />
            <h2 className="text-3xl font-poppins font-bold text-brown">Festival Calendar</h2>
          </motion.div>
          <p className="text-lg text-brown/80">Discover upcoming festivals and auspicious dates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="calendar-container"
          >
            <Calendar
              onChange={handleDateChange}
              value={value}
              tileClassName={({ date }) => 
                isFestivalDate(date) ? 'bg-gold/20 text-maroon font-bold' : ''
              }
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-cream p-6 rounded-lg shadow-lg"
          >
            <h3 className="font-poppins font-bold text-xl text-brown mb-6 flex items-center">
              <Star className="w-5 h-5 text-gold mr-2" />
              Festivals in {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
            </h3>
            
            {festivals.length > 0 ? (
              <div className="space-y-4">
                {festivals.map((festival, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-poppins font-bold text-lg text-maroon mb-1">
                          {festival.festival_name}
                        </h4>
                        <p className="text-brown/70 mb-2">{festival.description}</p>
                        <div className="space-y-1 text-sm text-brown/70">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4" />
                            {new Date(festival.date).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4" />
                            {festival.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-brown/60">
                <CalendarIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No festivals scheduled for this month</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}