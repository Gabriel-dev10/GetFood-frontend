import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight, Gift, Loader2 } from 'lucide-react';
import { useState } from 'react';
import type { Recompensa } from '../model/types';

interface RecompensasListProps {
  recompensas: Recompensa[];
  loading?: boolean;
  pontosUsuario?: number;
  onRecompensaClick?: (recompensa: Recompensa) => void;
}

export default function RecompensasList({
  recompensas,
  loading = false,
  pontosUsuario = 0,
  onRecompensaClick,
}: RecompensasListProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 6;

  if (loading) {
    return (
      <section className="mb-8">
        <h2 className="text-lg text-[#4E2010] font-bold mb-4 pl-3 border-l-4 border-[#5C3A1E]">
          Recompensas Disponíveis
        </h2>
        <div className="flex justify-center items-center py-10">
          <Loader2 className="animate-spin text-[#4E2010]" size={40} />
        </div>
      </section>
    );
  }

  if (recompensas.length === 0) {
    return (
      <section className="mb-8">
        <h2 className="text-lg text-[#4E2010] font-bold mb-4 pl-3 border-l-4 border-[#5C3A1E]">
          Recompensas Disponíveis
        </h2>
        <div className="bg-[#292929]/70 p-6 rounded-xl text-center">
          <p className="text-white/70">Nenhuma recompensa disponível no momento.</p>
        </div>
      </section>
    );
  }

  const totalPages = Math.ceil(recompensas.length / itemsPerPage);
  const displayedItems = recompensas.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (
    <section className="mb-8">
      <div className="flex items-start justify-between mb-4 gap-2">
        <h2 className="text-base sm:text-lg text-[#4E2010] font-bold leading-tight max-w-[62%] sm:max-w-none pl-3 border-l-4 border-[#5C3A1E]">
          Recompensas Disponíveis
        </h2>

        {totalPages > 1 && (
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <span className="text-xs sm:text-[10px] font-bold text-[#4E2010]/70 whitespace-nowrap mr-1">
              {currentPage + 1} de {totalPages}
            </span>
            <button
              type="button"
              onClick={prevPage}
              disabled={currentPage === 0}
              className="p-1.5 rounded-lg bg-[#5C3A1E] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#4E2010] transition-all shadow-sm"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              onClick={nextPage}
              disabled={currentPage === totalPages - 1}
              className="p-1.5 rounded-lg bg-[#5C3A1E] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#4E2010] transition-all shadow-sm"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 min-h-[280px]">
        <AnimatePresence mode="wait">
          {displayedItems.map(recompensa => {
            const podeResgatar = pontosUsuario >= recompensa.pontos;

            return (
              <motion.div
                key={recompensa.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={`bg-[#292929]/70 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer flex flex-col ${
                  podeResgatar
                    ? 'border-2 border-[#C9A882] ring-1 ring-[#C9A882]/20 shadow-[0_0_14px_rgba(201,168,130,0.18)]'
                    : 'border border-white/10'
                }`}
                whileHover={{ scale: 1.03 }}
                onClick={() => onRecompensaClick?.(recompensa)}
              >
                <div className="p-3 sm:p-4 text-sm flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-1 gap-1">
                    <p className="font-bold text-white text-xs sm:text-sm leading-tight">{recompensa.titulo}</p>
                    {podeResgatar && <CheckCircle2 className="text-[#C9A882] w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5" />}
                  </div>
                  {recompensa.descricao && (
                    <p className="text-[10px] sm:text-xs text-white/60 mb-2 line-clamp-2 italic">
                      {recompensa.descricao}
                    </p>
                  )}
                  <div className="mt-auto pt-2 border-t border-white/5">
                    <p className="text-[10px] sm:text-xs text-white/80 flex items-center gap-1 font-semibold">
                      <Gift className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {recompensa.pontos}{' '}
                      <span className="text-[8px] uppercase tracking-tighter opacity-70">pts</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
