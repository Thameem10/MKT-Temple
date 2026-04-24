import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, DollarSign, Flame, Star, Gift, Package } from 'lucide-react';
import { LoginModal } from '../components/LoginModal';
import { PaymentModal } from '../components/PaymentModal';

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: React.ElementType;
  duration: string;
  requiresSlot: boolean;
}

interface PrasadamItem {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
}

export function Bookings() {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [prasadamQuantities, setPrasadamQuantities] = useState<Record<string, number>>({});
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const services: Service[] = [
    {
      id: 'athma-shanti',
      name: 'Athma Shanti',
      description: 'Special prayers for peace of departed souls',
      price: 101,
      icon: Star,
      duration: '45 mins',
      requiresSlot: true
    },
    {
      id: 'athma-jothi',
      name: 'Athma Jothi',
      description: 'Sacred lamp lighting ceremony',
      price: 51,
      icon: Flame,
      duration: '30 mins',
      requiresSlot: true
    },
    {
      id: 'archana',
      name: 'Archana/Abhishekam',
      description: 'Traditional puja and sacred bathing ritual',
      price: 25,
      icon: Gift,
      duration: '20 mins',
      requiresSlot: true
    },
    {
      id: 'prasadam',
      name: 'Buy Prasadam',
      description: 'Sacred offerings from the temple',
      price: 0,
      icon: Package,
      duration: 'Immediate',
      requiresSlot: false
    }
  ];

  const prasadamItems: PrasadamItem[] = [
    {
      id: 'laddu',
      name: 'Laddu Prasadam',
      description: 'Sweet offering made with besan flour and sugar',
      price: 2.50,
      unit: 'piece'
    },
    {
      id: 'puliyodharai',
      name: 'Puliyodharai',
      description: 'Traditional tamarind rice',
      price: 5,
      unit: 'packet'
    },
    {
      id: 'sundal',
      name: 'Sundal',
      description: 'Blessed chickpea offering',
      price: 3,
      unit: 'packet'
    },
    {
      id: 'vibhuti',
      name: 'Vibhuti',
      description: 'Sacred ash',
      price: 1.50,
      unit: 'packet'
    }
  ];

  const generateTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    for (let hour = 6; hour <= 20; hour++) {
      const available = Math.random() > 0.3;
      slots.push({
        id: `slot-${hour}`,
        time: `${hour.toString().padStart(2, '0')}:00`,
        available
      });
    }
    return slots;
  };

  const timeSlots = generateTimeSlots();

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
    setSelectedSlot('');
  };

  const handleQuantityChange = (itemId: string, quantity: number) => {
    setPrasadamQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, quantity)
    }));
  };

  const calculateTotal = () => {
    if (selectedService === 'prasadam') {
      return Object.entries(prasadamQuantities).reduce((total, [itemId, quantity]) => {
        const item = prasadamItems.find(i => i.id === itemId);
        return total + (item?.price || 0) * quantity;
      }, 0);
    }
    return services.find(s => s.id === selectedService)?.price || 0;
  };

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    setIsPaymentModalOpen(true);
  };

  const handleProceedToPayment = () => {
    if (!isAuthenticated) {
      setIsLoginModalOpen(true);
    } else {
      setIsPaymentModalOpen(true);
    }
  };

  const selectedServiceData = services.find(s => s.id === selectedService);
  const requiresSlot = selectedServiceData?.requiresSlot ?? true;

  const canProceed = selectedService && (
    (requiresSlot && selectedDate && selectedSlot) ||
    (!requiresSlot && Object.values(prasadamQuantities).some(q => q > 0))
  );

  return (
    <section className="pt-24 md:pt-32 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-poppins font-bold text-brown mb-4">Book Temple Services</h1>
          <p className="text-lg text-brown/80 max-w-2xl mx-auto">
            Select from our available services and sacred offerings
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-poppins font-bold text-brown mb-6">Select Service</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedService === service.id
                        ? 'border-maroon bg-maroon/5'
                        : 'border-transparent bg-cream hover:bg-maroon/5'
                    }`}
                    onClick={() => setSelectedService(service.id)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center">
                        <service.icon className="w-5 h-5 text-maroon" />
                      </div>
                      <div>
                        <h3 className="font-poppins font-bold text-brown">{service.name}</h3>
                        <p className="text-sm text-brown/70 mb-2">{service.description}</p>
                        <div className="flex items-center gap-2 text-sm">
                          {service.id !== 'prasadam' && (
                            <span className="bg-maroon/10 text-maroon px-2 py-1 rounded-full">
                              S${service.price}
                            </span>
                          )}
                          <span className="text-brown/60">{service.duration}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {selectedService === 'prasadam' ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-poppins font-bold text-brown mb-6">Select Prasadam Items</h2>
                <div className="space-y-4">
                  {prasadamItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-cream rounded-lg">
                      <div>
                        <h3 className="font-poppins font-bold text-brown">{item.name}</h3>
                        <p className="text-sm text-brown/70">{item.description}</p>
                        <p className="text-maroon font-medium">S${item.price.toFixed(2)} per {item.unit}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleQuantityChange(item.id, (prasadamQuantities[item.id] || 0) - 1)}
                          className="w-8 h-8 rounded-full bg-maroon/10 text-maroon hover:bg-maroon/20 flex items-center justify-center"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          min="0"
                          value={prasadamQuantities[item.id] || 0}
                          onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 0)}
                          className="w-16 text-center rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                        />
                        <button
                          onClick={() => handleQuantityChange(item.id, (prasadamQuantities[item.id] || 0) + 1)}
                          className="w-8 h-8 rounded-full bg-maroon/10 text-maroon hover:bg-maroon/20 flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : selectedService && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-poppins font-bold text-brown mb-6">Select Date & Time</h2>
                
                <div className="mb-6">
                  <label className="block text-brown font-medium mb-2">Select Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/60 w-5 h-5" />
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={handleDateChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border-2 border-maroon/20 focus:border-maroon focus:ring-1 focus:ring-maroon outline-none"
                    />
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <h3 className="font-poppins font-medium text-brown mb-4">Available Time Slots</h3>
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.id}
                          disabled={!slot.available}
                          onClick={() => setSelectedSlot(slot.id)}
                          className={`p-2 rounded-lg text-center transition-all ${
                            !slot.available
                              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              : selectedSlot === slot.id
                              ? 'bg-maroon text-white'
                              : 'bg-cream hover:bg-maroon/10 text-brown'
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-poppins font-bold text-brown mb-6">Booking Summary</h2>
              
              {selectedService ? (
                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-cream rounded-lg">
                    <h3 className="font-poppins font-bold text-brown mb-2">
                      {selectedServiceData?.name}
                    </h3>
                    <p className="text-brown/70 text-sm mb-2">
                      {selectedServiceData?.description}
                    </p>
                    {selectedService === 'prasadam' ? (
                      <div className="space-y-2">
                        {Object.entries(prasadamQuantities).map(([itemId, quantity]) => {
                          if (quantity <= 0) return null;
                          const item = prasadamItems.find(i => i.id === itemId);
                          if (!item) return null;
                          return (
                            <div key={itemId} className="flex justify-between text-sm">
                              <span>{item.name} x {quantity}</span>
                              <span>S${(item.price * quantity).toFixed(2)}</span>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      selectedDate && selectedSlot && (
                        <div className="text-sm text-brown/70">
                          <p>Date: {new Date(selectedDate).toLocaleDateString()}</p>
                          <p>Time: {timeSlots.find(s => s.id === selectedSlot)?.time}</p>
                        </div>
                      )
                    )}
                  </div>
                  
                  <div className="border-t border-brown/10 pt-4">
                    <div className="flex justify-between items-center font-bold">
                      <span className="text-brown">Total Amount</span>
                      <span className="text-maroon">S${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-brown/60 text-center">
                  Please select a service to view booking summary
                </p>
              )}

              <button
                disabled={!canProceed}
                onClick={handleProceedToPayment}
                className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 ${
                  canProceed
                    ? 'bg-maroon text-white hover:bg-maroon/90'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                } transition-colors`}
              >
                <DollarSign className="w-5 h-5" />
                Proceed to Payment
              </button>

              <p className="text-center text-sm text-brown/60 mt-4">
                By proceeding, you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      </div>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
        redirectTo={null}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        amount={calculateTotal()}
      />
    </section>
  );
}