import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, ChevronLeft, ChevronRight, Clock, Crown, Loader2, Trophy } from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/auth-provider';
import { recompensaApi } from '@/entities/recompensa/api/recompensa-api';
import type { Recompensa, RecompensaResgatada } from '@/entities/recompensa/model/types';
import { useRecompensas } from '@/entities/recompensa/model/use-recompensas';
import { useRecompensasResgatadas } from '@/entities/recompensa/model/use-recompensas-resgatadas';
import RecompensaModal from '@/entities/recompensa/ui/RecompensaModal';
import RecompensasList from '@/entities/recompensa/ui/RecompensasList';
import { usePontos } from '@/entities/user/model/use-pontos';
import ProgressCard from '@/entities/user/ui/ProgressCard';
import PopupLogin from '@/features/auth-login/ui/PopupLogin';
import CelebracaoResgate from '@/features/resgate-recompensa/ui/CelebracaoResgate';
import { scanQr } from '@/features/scan-qr/api/scan-qr';
import RecompensaResgatadaModal from '@/features/utilizar-recompensa/ui/RecompensaResgatadaModal';
import { HORARIOS_FUNCIONAMENTO, VALIDADE_GERAL_RECOMPENSAS } from '@/shared/constants';
import { useScrollLock } from '@/shared/hooks/use-scroll-lock';
import InfoModal from '@/shared/ui/InfoModal';
import PopupFeedback from '@/shared/ui/PopupFeedback';
import Footer from '@/widgets/footer/ui/Footer';
import NavBottom from '@/widgets/nav-bottom/ui/NavBottom';

const QRScanner = lazy(() => import('@/features/scan-qr/ui/QRScanner'));

export default function PagPontosPage() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();
  const queryClient = useQueryClient();

  const { data: pontosData, isLoading: loadingPontos } = usePontos();
  const pontos = pontosData?.pontos_total ?? 0;
  const pontosAcumulados = pontosData?.pontos_acumulados ?? 0;

  const { data: recompensas = [], isLoading: loadingRecompensas } = useRecompensas();
  const { data: recompensasResgatadas = [], isLoading: loadingRecompensasResgatadas } = useRecompensasResgatadas();

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'warning'>('success');
  const [scanLocked, setScanLocked] = useState(false);
  const [selectedRecompensa, setSelectedRecompensa] = useState<Recompensa | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRecompensaResgatada, setSelectedRecompensaResgatada] = useState<RecompensaResgatada | null>(null);
  const [isModalResgatadaOpen, setIsModalResgatadaOpen] = useState(false);
  const [showCelebracao, setShowCelebracao] = useState(false);
  const [recompensaResgatadaTitulo, setRecompensaResgatadaTitulo] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState<'Sobre' | 'Horario' | 'Pagamento'>('Sobre');
  const [paginaAtivos, setPaginaAtivos] = useState(0);

  const itensPorPagina = 6;

  useScrollLock(showInfo);

  const cuponsAtivos = recompensasResgatadas.filter(r => {
    const expirado = r.data_validade ? new Date(r.data_validade) < new Date() : false;
    return !r.utilizado && !expirado;
  });

  const totalPaginasAtivos = Math.ceil(cuponsAtivos.length / itensPorPagina);
  const cuponsAtivosExibidos = cuponsAtivos.slice(paginaAtivos * itensPorPagina, (paginaAtivos + 1) * itensPorPagina);

  const scanMutation = useMutation({
    mutationFn: (codigoQR: string) => scanQr(codigoQR),
    onSuccess: data => {
      setAlertType('success');
      setAlertMessage(`${data.message}\nPontos totais: ${data.pontosTotal}`);
      queryClient.invalidateQueries({ queryKey: ['pontos'] });
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
        setScanLocked(false);
      }, 3000);
    },
    onError: (err: unknown) => {
      const status = (err as { response?: { status?: number } })?.response?.status;
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Erro ao processar QR Code';
      if (status === 409) {
        setAlertType('warning');
        setAlertMessage('Você já escaneou este QR Code!\n\nTente outro código.');
      } else {
        setAlertType('error');
        setAlertMessage(typeof msg === 'string' ? msg : 'Erro ao processar QR Code');
      }
      setShowAlert(true);
      setTimeout(() => {
        setShowAlert(false);
        setScanLocked(false);
      }, 3000);
    },
  });

  const resgatarMutation = useMutation({
    mutationFn: (recompensaId: number) => recompensaApi.resgatar(recompensaId),
    onSuccess: (_data, recompensaId) => {
      setIsModalOpen(false);
      const recompensa = recompensas.find(r => r.id === recompensaId);
      if (recompensa) {
        setRecompensaResgatadaTitulo(recompensa.titulo);
        setShowCelebracao(true);
      }
      queryClient.invalidateQueries({ queryKey: ['pontos'] });
      queryClient.invalidateQueries({ queryKey: ['recompensas-resgatadas'] });
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Não foi possível resgatar a recompensa';
      setAlertType('error');
      setAlertMessage(`Erro: ${typeof msg === 'string' ? msg : 'Erro ao resgatar'}`);
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    },
  });

  const utilizarMutation = useMutation({
    mutationFn: (resgateId: number) => recompensaApi.utilizar(resgateId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recompensas-resgatadas'] });
      setAlertType('success');
      setAlertMessage('Cupom marcado como utilizado com sucesso!');
      setShowAlert(true);
    },
  });

  const handleScanSuccess = (codigo: string) => {
    if (scanLocked || scanMutation.isPending) return;
    setScanLocked(true);
    scanMutation.mutate(codigo);
  };

  const handleRecompensaClick = (recompensa: Recompensa) => {
    setSelectedRecompensa(recompensa);
    setIsModalOpen(true);
  };

  const handleResgatar = async (recompensaId: number) => {
    await resgatarMutation.mutateAsync(recompensaId);
  };

  const handleMarcarUtilizado = (resgateId: number) => {
    utilizarMutation.mutate(resgateId);
  };

  const handleRecompensaResgatadaClick = (recompensa: RecompensaResgatada) => {
    setSelectedRecompensaResgatada(recompensa);
    setIsModalResgatadaOpen(true);
  };

  if (isLoading || loadingPontos) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#C9A882]">
        <Loader2 className="animate-spin text-[#4E2010]" size={60} />
      </main>
    );
  }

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
        <h1 className="text-[#4E2010] absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold">Pontos</h1>
        <div className="w-[72px]" />
      </div>

      <ProgressCard
        userName={user?.name}
        pontos={pontos}
        pontosAcumulados={pontosAcumulados}
        validade={VALIDADE_GERAL_RECOMPENSAS}
      />

      <div className="flex justify-center gap-10 sm:gap-16 mb-8">
        <button
          type="button"
          onClick={() => navigate('/perfil#conquistas')}
          className="flex flex-col items-center gap-1.5 sm:gap-2"
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#5C3A1E] flex items-center justify-center shadow-md">
            <Trophy className="text-white w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <span className="text-[#4E2010] text-[10px] sm:text-xs font-semibold">Conquistas</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/ranking')}
          className="flex flex-col items-center gap-1.5 sm:gap-2"
        >
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#5C3A1E] flex items-center justify-center shadow-md">
            <Crown className="text-white w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          <span className="text-[#4E2010] text-[10px] sm:text-xs font-semibold">Ranking</span>
        </button>
      </div>

      <Suspense fallback={<div className="p-4 text-center text-[#4E2010]">Carregando leitor de câmera...</div>}>
        <QRScanner onScanSuccess={handleScanSuccess} />
      </Suspense>

      <RecompensasList
        recompensas={recompensas}
        loading={loadingRecompensas}
        pontosUsuario={pontos}
        onRecompensaClick={handleRecompensaClick}
      />

      <section className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
          <div className="flex items-center justify-between w-full">
            <h2 className="text-lg text-[#4E2010] font-bold pl-3 border-l-4 border-[#5C3A1E]">Meus Cupons</h2>

            {totalPaginasAtivos > 1 && (
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-[#4E2010]/60 uppercase tracking-widest mr-1">
                  {paginaAtivos + 1} / {totalPaginasAtivos}
                </span>
                <button
                  type="button"
                  onClick={() => setPaginaAtivos(p => Math.max(0, p - 1))}
                  disabled={paginaAtivos === 0}
                  className="p-1.5 rounded-lg bg-[#C5B595] text-[#4E2010] disabled:opacity-30 hover:bg-[#4E2010] hover:text-white transition-all shadow-sm"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setPaginaAtivos(p => Math.min(totalPaginasAtivos - 1, p + 1))}
                  disabled={paginaAtivos >= totalPaginasAtivos - 1}
                  className="p-1.5 rounded-lg bg-[#C5B595] text-[#4E2010] disabled:opacity-30 hover:bg-[#4E2010] hover:text-white transition-all shadow-sm"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          <div className="flex bg-[#C5B595]/50 p-1 rounded-xl border border-[#4E2010]/10 w-fit">
            <button
              type="button"
              className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#4E2010] text-white shadow-md"
            >
              Ativos ({cuponsAtivos.length})
            </button>
          </div>
        </div>

        {loadingRecompensasResgatadas ? (
          <div className="flex justify-center items-center py-10">
            <Loader2 className="animate-spin text-[#4E2010]" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 min-h-[160px]">
            <AnimatePresence mode="wait">
              {cuponsAtivosExibidos.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full bg-[#8A7D6A]/30 p-8 rounded-2xl text-center border-2 border-dashed border-[#4E2010]/20"
                >
                  <p className="text-[#4E2010]/60 text-sm font-medium">Nenhum cupom ativo no momento.</p>
                </motion.div>
              ) : (
                cuponsAtivosExibidos.map(recompensa => {
                  const formatarData = (dataString?: string | null) => {
                    if (!dataString) return 'Sem validade';
                    const data = new Date(dataString);
                    return data.toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric',
                      timeZone: 'UTC',
                    });
                  };

                  const expirado = recompensa.data_validade ? new Date(recompensa.data_validade) < new Date() : false;

                  const isHistorico = recompensa.utilizado || expirado;

                  return (
                    <motion.div
                      key={recompensa.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.2 }}
                      className={`rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all group cursor-pointer border-2 flex flex-col h-full ${
                        isHistorico
                          ? 'bg-[#C5B595]/40 border-[#8A7D6A]/30 grayscale-[0.6]'
                          : 'bg-[#C5B595] border-[#C9A882]'
                      }`}
                      whileHover={{ scale: 1.03 }}
                      onClick={() => handleRecompensaResgatadaClick(recompensa)}
                    >
                      <div className="p-3 sm:p-4 flex-1 flex flex-col">
                        <div className="flex items-center justify-between mb-2 gap-1">
                          <p
                            className={`font-bold text-xs sm:text-sm line-clamp-1 ${
                              isHistorico ? 'text-[#4E2010]/60' : 'text-[#4E2010]'
                            }`}
                          >
                            {recompensa.titulo}
                          </p>
                          {recompensa.utilizado ? (
                            <span className="text-[9px] bg-[#4E2010]/20 text-[#4E2010] px-2 py-0.5 rounded-full font-bold uppercase">
                              Usado
                            </span>
                          ) : expirado ? (
                            <span className="text-[9px] bg-red-900/20 text-red-700 px-2 py-0.5 rounded-full font-bold uppercase">
                              Expirado
                            </span>
                          ) : (
                            <span className="text-[9px] bg-[#C9A882] text-[#4E2010] px-2 py-0.5 rounded-full font-bold uppercase shadow-sm">
                              Ativo
                            </span>
                          )}
                        </div>

                        <div className="space-y-1.5 mt-auto">
                          <p
                            className={`text-[10px] flex items-center gap-1.5 ${
                              isHistorico ? 'text-[#4E2010]/40' : 'text-[#4E2010]/70'
                            }`}
                          >
                            <Clock size={12} />
                            {recompensa.data_validade
                              ? `Vence: ${formatarData(recompensa.data_validade)}`
                              : 'Uso Ilimitado'}
                          </p>
                          <p
                            className={`text-[10px] flex items-center gap-1.5 ${
                              isHistorico ? 'text-[#4E2010]/40' : 'text-[#4E2010]/70'
                            }`}
                          >
                            <CheckCircle size={12} />
                            {recompensa.utilizado ? 'Já utilizado' : expirado ? 'Fora do prazo' : 'Disponível'}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        )}
      </section>

      <InfoModal
        showInfo={showInfo}
        abaAtiva={abaAtiva}
        setAbaAtiva={setAbaAtiva}
        horarios={HORARIOS_FUNCIONAMENTO}
        onClose={() => setShowInfo(false)}
      />

      <Footer
        onContatoClick={() => {
          setAbaAtiva('Sobre');
          setShowInfo(true);
        }}
      />
      <NavBottom />

      <RecompensaModal
        recompensa={selectedRecompensa}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pontosUsuario={pontos}
        onResgatar={handleResgatar}
      />

      <RecompensaResgatadaModal
        recompensa={selectedRecompensaResgatada}
        isOpen={isModalResgatadaOpen}
        onClose={() => setIsModalResgatadaOpen(false)}
        onMarcarUtilizado={handleMarcarUtilizado}
      />

      <CelebracaoResgate
        isOpen={showCelebracao}
        recompensaTitulo={recompensaResgatadaTitulo}
        onClose={() => setShowCelebracao(false)}
      />

      {showAlert && (
        <PopupFeedback
          title="GBC Coffee"
          message={alertMessage}
          type={alertType}
          onClose={() => {
            setShowAlert(false);
            setScanLocked(false);
          }}
        />
      )}

      {!user && <PopupLogin />}
    </main>
  );
}
