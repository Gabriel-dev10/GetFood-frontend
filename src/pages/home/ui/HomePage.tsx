import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { useAuth } from '@/app/providers/auth-provider';
import UserBadge from '@/entities/user/ui/UserBadge';
import LoginIcon from '@/features/auth-login/ui/LoginIcon';
import { HORARIOS_FUNCIONAMENTO } from '@/shared/constants';
import { useScrollLock } from '@/shared/hooks/use-scroll-lock';
import BarraHorizontal from '@/shared/ui/BarraHorizontal';
import InfoModal from '@/shared/ui/InfoModal';
import LoadingSkeleton from '@/shared/ui/LoadingSkeleton';
import Footer from '@/widgets/footer/ui/Footer';
import NavBottom from '@/widgets/nav-bottom/ui/NavBottom';

export default function HomePage() {
  const { user, isLoading } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showInfo, setShowInfo] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState<'Sobre' | 'Horario' | 'Pagamento'>('Sobre');

  useEffect(() => {
    const contato = searchParams.get('contato');
    if (contato === 'true') {
      setAbaAtiva('Sobre');
      setShowInfo(true);
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('contato');
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useScrollLock(showInfo);

  return (
    <main className="min-h-screen px-4 pt-4 pb-20 w-full max-w-screen-xl mx-auto relative mt-3 text-white">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative flex items-center justify-between mb-6 px-2 py-2 rounded-xl"
      >
        <button
          type="button"
          onClick={() => setShowInfo(true)}
          className="flex items-center gap-2 text-sm font-semibold text-[#4E2010] px-3 py-2 rounded-lg transition-all duration-300 hover:text-white hover:bg-[#4E2010]"
          aria-label="Informações"
        >
          <Info size={22} strokeWidth={2} />
          <span className="hidden sm:inline">Info</span>
        </button>

        <h1 className="text-[#4E2010] absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold">
          GBC <span className="font-dancingScript">Coffee</span>
        </h1>

        <div className="relative">
          {isLoading ? (
            <LoadingSkeleton />
          ) : !user ? (
            <LoginIcon />
          ) : (
            <UserBadge image={user.image ?? null} name={user.name ?? 'Usuário'} />
          )}
        </div>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl overflow-hidden shadow-lg mb-8"
      >
        <Swiper
          spaceBetween={10}
          slidesPerView={1}
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          speed={1200}
        >
          {[1, 2, 3].map(num => (
            <SwiperSlide key={`slide-${num}`}>
              <div className="relative w-full h-[200px] md:h-[350px]">
                <img src="/Img/logocarrossel.png" alt="Banner promocional" className="object-cover w-full h-full" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.section>

      <InfoModal
        showInfo={showInfo}
        abaAtiva={abaAtiva}
        setAbaAtiva={setAbaAtiva}
        horarios={HORARIOS_FUNCIONAMENTO}
        onClose={() => setShowInfo(false)}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mb-8"
      >
        <BarraHorizontal />
      </motion.div>

      <Footer
        onContatoClick={() => {
          setAbaAtiva('Sobre');
          setShowInfo(true);
        }}
      />
      <NavBottom />
    </main>
  );
}
