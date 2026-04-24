import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  redirectTo?: string;
}

export function LoginModal({ isOpen, onClose, onSuccess, redirectTo }: LoginModalProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  // Hardcoded values for demo
  const DEMO_PHONE = '9876543210';
  const DEMO_OTP = '123456';

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone === DEMO_PHONE) {
      setStep('otp');
    } else {
      alert('Please use the demo phone number: 9876543210');
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === DEMO_OTP) {
      onSuccess();
      if (redirectTo) {
        navigate(redirectTo);
      }
    } else {
      alert('Please use the demo OTP: 123456');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-poppins font-bold text-brown">Login</h2>
              <button
                onClick={onClose}
                className="text-brown/60 hover:text-brown transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <AnimatePresence mode="wait">
                {step === 'phone' ? (
                  <motion.form
                    key="phone"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onSubmit={handlePhoneSubmit}
                  >
                    <div className="mb-6">
                      <label className="block text-brown font-medium mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/60 w-5 h-5" />
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none text-brown"
                          placeholder="Enter your phone number"
                          required
                        />
                      </div>
                      <p className="mt-2 text-sm text-brown/60">
                        Demo number: 9876543210
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-maroon text-white py-3 rounded-xl font-bold hover:bg-maroon/90 transition-colors flex items-center justify-center gap-2"
                    >
                      Continue
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.form
                    key="otp"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    onSubmit={handleOtpSubmit}
                  >
                    <div className="mb-6">
                      <label className="block text-brown font-medium mb-2">
                        Enter OTP
                      </label>
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none text-center text-2xl tracking-wider text-brown"
                        placeholder="• • • • • •"
                        maxLength={6}
                        required
                      />
                      <p className="mt-2 text-sm text-brown/60">
                        Demo OTP: 123456
                      </p>
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setStep('phone')}
                        className="flex-1 border-2 border-maroon text-maroon py-3 rounded-xl font-bold hover:bg-maroon/5 transition-colors"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-maroon text-white py-3 rounded-xl font-bold hover:bg-maroon/90 transition-colors"
                      >
                        Verify OTP
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}