import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, Coins, HelpCircle, Star, Trophy } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRanking } from '@/entities/ranking/model/use-ranking';
import Footer from '@/widgets/footer/ui/Footer';
import NavBottom from '@/widgets/nav-bottom/ui/NavBottom';

interface RankUser {
  id: number;
  name: string | null;
  image?: string | null;
  nivel?: number | null;
  pontos_gastos?: number;
  total_conquistas?: number;
  pontos_acumulados?: number;
}

export default function RankingPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'gastos' | 'conquistas' | 'xp'>('gastos');
  const { data: rankingData } = useRanking();

  const getList = (): RankUser[] => {
    if (!rankingData) return [];
    if (activeTab === 'gastos') return rankingData.gastos || [];
    if (activeTab === 'conquistas') return rankingData.conquistas || [];
    return rankingData.xp || [];
  };

  const list = getList();

  const getValueText = (user: RankUser) => {
    if (activeTab === 'gastos') return `${user.pontos_gastos?.toLocaleString() || 0} pontos gastos`;
    if (activeTab === 'conquistas') return `${user.total_conquistas || 0} conquistas`;
    return `${user.pontos_acumulados?.toLocaleString() || 0} XP`;
  };

  return (
    <main className="min-h-screen px-4 pt-4 pb-20 w-full max-w-screen-xl mx-auto relative mt-3">
      <div className="relative flex items-center justify-between mb-6 px-2 py-2 rounded-xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-[#4E2010] px-3 py-2 rounded-lg transition-all duration-300 hover:text-white hover:bg-[#4E2010]"
        >
          <ChevronLeft size={22} strokeWidth={2} />
          <span className="hidden sm:inline">Voltar</span>
        </button>
        <h1 className="text-[#4E2010] absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold">Ranking</h1>
        <button
          type="button"
          className="flex items-center gap-2 text-sm font-semibold text-[#4E2010] px-3 py-2 rounded-lg transition-all duration-300 hover:text-white hover:bg-[#4E2010]"
        >
          <HelpCircle size={22} strokeWidth={2} />
        </button>
      </div>

      <div className="flex bg-[#C5B595]/80 rounded-2xl p-1.5 mb-4 gap-1">
        {(['gastos', 'conquistas', 'xp'] as const).map(tab => {
          const Icon = tab === 'gastos' ? Coins : tab === 'conquistas' ? Trophy : Star;
          const label = tab === 'gastos' ? 'Gastos' : tab === 'conquistas' ? 'Conquistas' : 'XP Total';
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all flex flex-col items-center gap-1 sm:gap-1.5 ${
                activeTab === tab ? 'bg-[#5C3A1E] text-white shadow-md' : 'text-[#5C3A1E]/70 hover:bg-[#5C3A1E]/10'
              }`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              {label}
            </button>
          );
        })}
      </div>

      <div className="h-px bg-[#4E2010]/20 mb-4" />

      <div className="space-y-3">
        <AnimatePresence mode="wait">
          {list.map((user, index) => (
            <motion.div
              key={`${activeTab}-${user.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center bg-[#9C8B70]/90 p-3 sm:p-3.5 md:p-4 rounded-2xl shadow-sm"
            >
              <span className="text-white/60 font-bold text-base sm:text-lg w-8 sm:w-9 text-center shrink-0">
                #{index + 1}
              </span>

              <div className="ml-2 sm:ml-3 flex-1 min-w-0">
                <p className="font-bold text-white text-xs sm:text-sm truncate">{user.name}</p>
                <p className="text-[10px] sm:text-xs text-white/60 flex items-center gap-1 mt-0.5">
                  <Star size={11} className="text-white/50 shrink-0" />
                  {getValueText(user)}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {list.length === 0 && (
          <div className="text-center text-[#4E2010]/50 py-10 text-sm">Nenhum dado encontrado para este ranking.</div>
        )}
      </div>

      <Footer />
      <NavBottom />
    </main>
  );
}
