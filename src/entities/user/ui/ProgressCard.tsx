import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { calcularNivel } from '@/shared/lib/level-system';

interface ProgressCardProps {
  userName?: string | null;
  pontos: number;
  pontosAcumulados: number;
  meta?: number;
  validade: string;
}

export default function ProgressCard({ userName, pontos, pontosAcumulados, validade }: ProgressCardProps) {
  const dadosNivel = calcularNivel(pontosAcumulados);
  const pontosProximoNivel = dadosNivel.meta - pontosAcumulados;

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-[#292929]/70 p-4 sm:p-6 rounded-2xl shadow-lg mb-6 relative overflow-hidden"
    >
      <div className="flex justify-between items-start mb-3 sm:mb-4 gap-2">
        <p className="text-base sm:text-xl font-bold text-white truncate">
          Olá, <span className="text-[#C9A882]">{userName ?? 'Visitante'}!</span>
        </p>
        <span className="bg-[#5C3A1E] text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-[#C9A882]/30 whitespace-nowrap shrink-0">
          Nível {dadosNivel.nivel}
        </span>
      </div>

      <div className="flex items-center gap-2.5 sm:gap-3 mb-3">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#5C3A1E] flex items-center justify-center shrink-0">
          <Trophy className="text-white w-5 h-5 sm:w-5.5 sm:h-5.5" />
        </div>
        <div className="min-w-0">
          <p className="text-2xl sm:text-3xl font-extrabold text-white leading-none">
            {pontos} <span className="text-base sm:text-lg font-bold">Pts</span>
          </p>
          <p className="text-[10px] sm:text-xs text-white/70 mt-0.5 truncate">
            {pontosProximoNivel > 0 ? `${pontosProximoNivel} pontos até o próximo nível` : 'Nível máximo atingido!'}
          </p>
        </div>
      </div>

      <div className="mb-3">
        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#C9A882] to-[#E6C697]"
            initial={{ width: 0 }}
            animate={{ width: `${dadosNivel.porcentagem}%` }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center pt-2 border-t border-white/10 gap-2">
        <span className="text-[10px] sm:text-xs text-white/60 truncate">XP Total: {pontosAcumulados}</span>
        <span className="text-[10px] sm:text-xs text-white/60 whitespace-nowrap">Válido até {validade}</span>
      </div>
    </motion.section>
  );
}
