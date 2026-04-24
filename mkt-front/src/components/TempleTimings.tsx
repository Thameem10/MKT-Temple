import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Sun, Moon, Star, Bell, icons } from "lucide-react";
import { getApiTempleTimes } from "../services/services";

interface TimingProps {
  icon: any;
  time: string;
  ritual: string;
  tamilRitual: string;
  description?: string;
}

const iconMap: Record<string, any> = {
  Sun,
  Bell,
  Moon,
  Clock,
  Star
};

const TimingCard = ({
  icon,
  time,
  ritual,
  tamilRitual,
  description
}: TimingProps) => {
  const IconComponent = iconMap[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
    >
      <div className="flex items-start gap-4">
        <div className="bg-maroon/10 p-3 rounded-full">
          <IconComponent className="w-6 h-6 text-maroon" />
        </div>

        <div>
          <div className="font-poppins font-bold text-maroon">{time}</div>
          <div className="text-lg font-medium text-brown mb-1">
            {tamilRitual}
          </div>
          <div className="tamil-text text-maroon mb-2">{ritual}</div>
          {description && (
            <div className="text-sm text-brown/70">{description}</div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export function TempleTimings() {
  const [dailyTimings, setDailyTimings] = useState<TimingProps[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchTempleTiming = async () => {
    try {
      const response = await getApiTempleTimes();
      if (Array.isArray(response.data.data)) {
        setDailyTimings(response.data.data);
      } else {
        setDailyTimings([]);
        setError(`Failed to load TempleTimings. Please try again later.`);
      }
    } catch (error) {
      setDailyTimings([]);
      setError(`Failed to load TempleTimings. Please try again later.`);
    }
  };

  useEffect(() => {
    fetchTempleTiming();
  }, []);

  return (
    <section className="py-16 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-2 mb-4"
          >
            <Clock className="w-8 h-8 text-maroon" />
            <h2 className="text-3xl font-poppins font-bold text-brown">
              Temple Timings
            </h2>
          </motion.div>
          <p className="text-lg text-brown/80">
            Daily Schedule and Special Timings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dailyTimings.map((timing, index) => (
            <TimingCard key={index} {...timing} />
          ))}
        </div>
      </div>
    </section>
  );
}
