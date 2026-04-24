import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, CreditCard, AlertCircle, Check } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
}

export function PaymentModal({ isOpen, onClose, amount }: PaymentModalProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setError('');

    // Demo card validation - remove spaces for comparison
    const cleanCardNumber = cardNumber.replace(/\s/g, '');
    if (cleanCardNumber !== '4242424242424242') {
      setError('Please use the demo card number: 4242 4242 4242 4242');
      setProcessing(false);
      return;
    }

    if (expiry !== '12/34') {
      setError('Please use the demo expiry: 12/34');
      setProcessing(false);
      return;
    }

    if (cvc !== '123') {
      setError('Please use the demo CVC: 123');
      setProcessing(false);
      return;
    }

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setCardNumber('');
        setExpiry('');
        setCvc('');
      }, 2000);
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length) {
      return parts.join(' ');
    } else {
      return value;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.slice(0, 2) + (v.length > 2 ? '/' + v.slice(2, 4) : '');
    }
    return v;
  };

  if (!isOpen) return null;

  return (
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
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
      >
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-poppins font-bold text-brown">Payment</h2>
          <button
            onClick={onClose}
            className="text-brown/60 hover:text-brown transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-cream rounded-xl p-4 mb-6">
            <p className="text-brown/80">Amount to Pay</p>
            <p className="text-3xl font-poppins font-bold text-brown">₹{amount}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-brown font-medium mb-2">
                Card Number
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/60 w-5 h-5" />
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                  placeholder="4242 4242 4242 4242"
                  maxLength={19}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-brown font-medium mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </div>
              <div>
                <label className="block text-brown font-medium mb-2">
                  CVC
                </label>
                <input
                  type="text"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  className="w-full px-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                  placeholder="123"
                  maxLength={3}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                <AlertCircle className="w-5 h-5" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={processing || success}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                success
                  ? 'bg-green-500 text-white'
                  : processing
                  ? 'bg-maroon/50 text-white cursor-not-allowed'
                  : 'bg-maroon text-white hover:bg-maroon/90'
              }`}
            >
              {success ? (
                <>
                  <Check className="w-5 h-5" />
                  Payment Successful
                </>
              ) : processing ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                <>
                  <CreditCard className="w-5 h-5" />
                  Pay ₹{amount}
                </>
              )}
            </button>

            <p className="text-center text-sm text-brown/60">
              Demo Card: 4242 4242 4242 4242 | Expiry: 12/34 | CVC: 123
            </p>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}