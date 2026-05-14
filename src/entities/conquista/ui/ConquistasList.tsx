import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coffee,
  Coins,
  Crown,
  DollarSign,
  Flame,
  Gift,
  Loader2,
  Lock,
  Medal,
  Package,
  QrCode,
  Scan,
  ShoppingBag,
  Star,
  Target,
  Trophy,
  Wallet,
} from 'lucide-react';
import type React from 'react';
import { useState } from 'react';
import type { Conquista } from '../model/types';

interface ConquistasListProps {
  conquistas: Conquista[];
  loading?: boolean;
  pontosUsuario?: number;
  onResgatar?: (conquistaId: number) => void;
}

export default function ConquistasList({ conquistas, loading = false, pontosUsuario = 0 }: ConquistasListProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (loading) {
    return (
      <section className="mb-10">
        <h2 className="text-xl text-[#4E2010] font-bold mb-6 pl-3 border-l-4 border-[#5C3A1E]">Conquistas</h2>
        <div className="flex justify-center items-center py-10 bg-black/50 rounded-2xl border border-white/10">
          <Loader2 className="animate-spin text-[#C9A882]" size={40} />
        </div>
      </section>
    );
  }

  if (conquistas.length === 0) {
    return (
      <section className="mb-10">
        <h2 className="text-xl text-[#4E2010] font-bold mb-6 pl-3 border-l-4 border-[#5C3A1E]">Conquistas</h2>
        <div className="bg-black/50 border border-white/10 p-8 rounded-2xl text-center shadow-xl">
          <p className="text-white/50 text-lg">Nenhuma conquista disponível no momento.</p>
        </div>
      </section>
    );
  }

  const conquistasDesbloqueadas = conquistas.filter(c => c.desbloqueada);
  const conquistasBloqueadas = conquistas.filter(c => !c.desbloqueada);

  return (
    <section className="mb-10">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl text-[#4E2010] font-bold pl-3 border-l-4 border-[#5C3A1E] flex items-center gap-2">
          Conquistas
          {conquistas.length > 0 && (
            <span className="text-base text-[#4E2010]/60 font-normal">
              ({conquistasDesbloqueadas.length}/{conquistas.length})
            </span>
          )}
        </h2>
        {conquistas.length > 4 && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-[#4E2010] font-semibold text-sm hover:text-[#C9A882] transition-colors px-4 py-2 rounded-lg"
          >
            {isExpanded ? (
              <>
                <span>Mostrar Menos</span>
                <ChevronUp size={20} />
              </>
            ) : (
              <>
                <span>Ver Todas</span>
                <ChevronDown size={20} />
              </>
            )}
          </button>
        )}
      </div>

      {conquistasBloqueadas.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg text-[#4E2010] font-semibold mb-4 flex items-center gap-2">
            Disponíveis ({conquistasBloqueadas.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(isExpanded ? conquistasBloqueadas : conquistasBloqueadas.slice(0, 6)).map(conquista => {
              const requisitoPontos = conquista.pontos_necessarios;
              const podeDesbloquear = requisitoPontos > 0 && pontosUsuario >= requisitoPontos;
              const IconComponent = getIconComponent(conquista.icone);

              return (
                <motion.div
                  key={conquista.id}
                  className={`relative flex items-center gap-4 p-5 rounded-2xl shadow-lg overflow-hidden border border-transparent transition-all duration-300 bg-black/50 ${
                    podeDesbloquear ? 'border-dashed border-[#C9A882] opacity-100' : 'opacity-60 border-white/10'
                  }`}
                  whileHover={{ scale: 1.01, y: 0 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="z-10 w-12 h-12 rounded-full flex items-center justify-center bg-[#C9A882]/15 border border-[#C9A882]/50 shadow-[0_6px_14px_rgba(0,0,0,0.35)]">
                    <IconComponent size={26} className="text-white" />
                  </div>
                  <div className="flex-1 z-10">
                    <p className="font-bold text-white/90 text-base mb-1">{conquista.titulo}</p>
                    <span className="text-sm text-white/50 line-clamp-2">{conquista.descricao}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {conquistasDesbloqueadas.length > 0 && (
        <div>
          <h3 className="text-lg text-[#4E2010] font-semibold mb-4 flex items-center gap-2">
            Concluídas ({conquistasDesbloqueadas.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {conquistasDesbloqueadas.map(conquista => {
              const IconComponent = getIconComponent(conquista.icone);

              return (
                <motion.div
                  key={conquista.id}
                  className="relative flex items-center gap-4 p-5 bg-black/50 rounded-2xl shadow-lg overflow-hidden group border border-[#C9A882]/50"
                  whileHover={{ scale: 1.03, y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-[#C9A882]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="z-10 w-12 h-12 rounded-full flex items-center justify-center bg-[#C9A882]/15 border border-[#C9A882]/50 shadow-[0_6px_14px_rgba(0,0,0,0.35)]">
                    <IconComponent size={26} className="text-white drop-shadow-lg" />
                  </div>
                  <div className="flex-1 z-10">
                    <p className="font-bold text-white text-base mb-1">{conquista.titulo}</p>
                    <span className="text-sm text-white/60 line-clamp-2">{conquista.descricao}</span>
                    {conquista.data_desbloqueio && (
                      <p className="text-xs text-[#C9A882]/70 mt-2">
                        Desbloqueada em {new Date(conquista.data_desbloqueio).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

function getIconComponent(iconName: string): React.FC<{ size: number; className?: string }> {
  const icons: { [key: string]: React.FC<{ size: number; className?: string }> } = {
    star: Star,
    target: Target,
    flame: Flame,
    trophy: Trophy,
    crown: Crown,
    gift: Gift,
    medal: Medal,
    coffee: Coffee,
    qrcode: QrCode,
    scan: Scan,
    package: Package,
    coins: Coins,
    shoppingbag: ShoppingBag,
    award: Award,
    wallet: Wallet,
    dollarsign: DollarSign,
    lock: Lock,
    checkcircle2: CheckCircle2,
  };

  const normalizedName = iconName ? iconName.toLowerCase().trim() : '';
  return icons[normalizedName] || Trophy;
}
