import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import GetFreeClassesForm from './GetFreeClassesForm';

const BookingModal = ({ isOpen, onClose }) => {
  // Prevent body scroll when modal is open to ensure "fixed" feel
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] z-10"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-slate-900 via-[#7c3aed] to-purple-900 p-6 text-white shrink-0 relative overflow-hidden flex justify-between items-start">
              <div className="relative z-10 pr-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-bold mb-3 border border-white/20">
                  <Sparkles size={12} /> Community Initiative
                </div>
                <h2 id="modal-title" className="text-2xl font-bold leading-tight">Book Your Free Class</h2>
                <p className="text-purple-100 text-sm mt-1 max-w-md opacity-90">
                  Join Nauman Mirza and the artisan team in Multan. Limited slots available.
                </p>
              </div>
              
              <button 
                onClick={onClose}
                className="relative z-20 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Decorative Background Element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            </div>

            {/* Content (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
              <GetFreeClassesForm onSuccess={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;