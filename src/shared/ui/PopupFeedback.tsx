import { motion } from 'framer-motion';

interface PopupFeedbackProps {
  title?: string;
  message: string;
  type: 'success' | 'error' | 'warning';
  onClose: () => void;
}

export default function PopupFeedback({ title = 'GBC Coffee', message, onClose, type }: PopupFeedbackProps) {
  const bgColor = {
    success: 'bg-[#4E2010]',
    error: 'bg-[#5C2A1E]',
    warning: 'bg-[#5C3A1E]',
  }[type];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className={`rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-8 max-w-sm w-full ${bgColor} border border-[#C9A882]/30 text-white relative overflow-hidden`}
      >
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#C9A882]/5 rounded-full blur-3xl"></div>

        <div className="text-center relative z-10">
          <div className="w-16 h-16 bg-[#C9A882]/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#C9A882]/20">
            <span className="text-2xl">{type === 'success' ? '☕' : type === 'error' ? '⚠️' : '✨'}</span>
          </div>

          <h2 className="text-xl font-black text-[#C9A882] mb-3 uppercase tracking-widest">{title}</h2>
          <p className="text-sm font-medium text-white/90 whitespace-pre-line leading-relaxed mb-8">{message}</p>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-[#C9A882] hover:bg-[#b89870] active:scale-95 text-[#4E2010] font-black py-4 rounded-2xl transition-all uppercase text-xs tracking-widest shadow-lg"
          >
            Entendido
          </button>
        </div>
      </motion.div>
    </div>
  );
}
