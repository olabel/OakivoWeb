import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  timelineMessage?: string;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  onClose,
  title,
  message,
  timelineMessage
}) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';
  const resolvedTimeline =
    timelineMessage || (isFr ? 'Nous répondons généralement sous 24 heures.' : 'We typically respond within 24 hours.');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="bg-[#070a09] border border-[#1e2d27] rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={isFr ? 'Fermer' : 'Close'}
              className="absolute top-4 right-4 text-[#a8b0ad] hover:text-white transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-[#0f5e4a]/25 border border-[#23c694]/35 flex items-center justify-center rounded-full mb-4">
                <CheckCircle2 size={32} className="text-[#23c694]" />
              </div>
              <h3 className="text-2xl font-display font-medium text-white">{title}</h3>
              <p className="text-sm text-[#dce3e0] font-light leading-relaxed">{message}</p>

              <div className="mt-6 p-4 bg-[#030504] rounded-xl border border-[#1e2d27]">
                <p className="text-xs text-[#23c694] font-mono text-center">
                  {resolvedTimeline}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 w-full py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#dce3e0] transition-colors cursor-pointer"
              >
                {isFr ? 'Fermer' : 'Done'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
