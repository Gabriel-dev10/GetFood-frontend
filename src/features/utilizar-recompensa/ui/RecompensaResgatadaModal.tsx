import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, X } from 'lucide-react';
import type { RecompensaResgatada } from '@/entities/recompensa/model/types';

interface RecompensaResgatadaModalProps {
  recompensa: RecompensaResgatada | null;
  isOpen: boolean;
  onClose: () => void;
  onMarcarUtilizado?: (id: number) => void;
}

export default function RecompensaResgatadaModal({
  recompensa,
  isOpen,
  onClose,
  onMarcarUtilizado,
}: RecompensaResgatadaModalProps) {
  if (!isOpen || !recompensa) return null;

  const expirado = recompensa.data_validade ? new Date(recompensa.data_validade) < new Date() : false;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-[#F5F5DC] w-full max-w-md rounded-2xl p-6 relative shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-[#4E2010]/60 hover:text-[#4E2010]"
          >
            <X size={24} />
          </button>

          <h2 className="text-2xl font-bold text-[#4E2010] mb-2 pr-8">{recompensa.titulo}</h2>

          {recompensa.descricao && <p className="text-[#4E2010]/80 mb-6 text-sm">{recompensa.descricao}</p>}

          {!recompensa.utilizado && !expirado && recompensa.codigo_offline && (
            <div className="bg-white rounded-xl p-4 border-2 border-dashed border-[#C9A882] text-center my-6">
              <p className="text-sm font-semibold text-[#4E2010]/70 mb-2 uppercase">Mostre este código no caixa:</p>
              <p className="text-3xl font-black tracking-widest text-[#4E2010]">{recompensa.codigo_offline}</p>
            </div>
          )}

          {!recompensa.utilizado && !expirado && onMarcarUtilizado && (
            <button
              type="button"
              onClick={() => {
                onMarcarUtilizado(recompensa.id);
                onClose();
              }}
              className="w-full bg-[#4E2010] text-white py-3 rounded-xl font-bold mt-4 flex justify-center items-center gap-2 hover:bg-[#3d190d] transition"
            >
              <CheckCircle size={20} /> Já utilizei este cupom no caixa
            </button>
          )}

          {(recompensa.utilizado || expirado) && (
            <div className="w-full bg-gray-300 text-gray-600 py-3 rounded-xl font-bold mt-4 text-center">
              {recompensa.utilizado ? 'Cupom já utilizado' : 'Cupom expirado'}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
