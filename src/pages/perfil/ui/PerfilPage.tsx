import { useMutation } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BarChart3, ChevronLeft, Crown, Loader2, LogOut, PencilIcon, Star, Trophy } from 'lucide-react';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/auth-provider';
import { useConquistas } from '@/entities/conquista/model/use-conquistas';
import ConquistasList from '@/entities/conquista/ui/ConquistasList';
import { useRanking } from '@/entities/ranking/model/use-ranking';
import { userApi } from '@/entities/user/api/user-api';
import { usePontos } from '@/entities/user/model/use-pontos';
import ProfileAvatar from '@/entities/user/ui/ProfileAvatar';
import { deleteAccount } from '@/features/auth-delete-account/api/delete-account';
import EncerrarContaModal from '@/features/auth-delete-account/ui/EncerrarContaModal';
import PopupLogin from '@/features/auth-login/ui/PopupLogin';
import { HORARIOS_FUNCIONAMENTO } from '@/shared/constants';
import { useScrollLock } from '@/shared/hooks/use-scroll-lock';
import { calcularNivel as calcularNivelXP } from '@/shared/lib/level-system';
import { calcularNivelConquistas as calcularNivelFidelidade } from '@/shared/lib/nivel-system';
import { validateEmail } from '@/shared/lib/validators';
import InfoModal from '@/shared/ui/InfoModal';
import PopupFeedback from '@/shared/ui/PopupFeedback';
import Footer from '@/widgets/footer/ui/Footer';
import NavBottom from '@/widgets/nav-bottom/ui/NavBottom';

export default function PerfilPage() {
  const navigate = useNavigate();
  const { user, isLoading, logout, refresh } = useAuth();

  const { data: pontosData } = usePontos();
  const pontos = pontosData?.pontos_total ?? 0;
  const pontosAcumulados = pontosData?.pontos_acumulados ?? 0;

  const { data: conquistas = [], isLoading: loadingConquistas } = useConquistas();
  const { data: rankingData } = useRanking();

  const [foto, setFoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [modalEncerrarAberto, setModalEncerrarAberto] = useState(false);
  const [timestamp, setTimestamp] = useState(Date.now());
  const [nomeEdit, setNomeEdit] = useState('');
  const [emailEdit, setEmailEdit] = useState('');
  const [error, setError] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState<'Sobre' | 'Horario' | 'Pagamento'>('Sobre');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState<'success' | 'error' | 'warning'>('success');

  const conquistasDesbloqueadas = conquistas.filter(c => c.desbloqueada).length;
  const fidelidadeInfo = calcularNivelFidelidade(conquistasDesbloqueadas);
  const xpInfo = calcularNivelXP(pontosAcumulados);

  const rankingPosition = useMemo(() => {
    if (!rankingData || !user?.name) return null;
    const idx = (rankingData.xp ?? []).findIndex(u => u.name === user.name);
    return idx >= 0 ? idx + 1 : null;
  }, [rankingData, user?.name]);

  useEffect(() => {
    if (user) {
      setFoto(user.image || null);
      setNomeEdit(user.name || '');
      setEmailEdit(user.email || '');
    }
  }, [user]);

  useScrollLock(showInfo);

  const updateMutation = useMutation({
    mutationFn: (input: { name: string; email: string }) => userApi.updateProfile(input),
    onSuccess: async () => {
      await refresh();
      setModalAberto(false);
    },
    onError: (err: unknown) => {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Erro ao editar informações';
      setError(typeof msg === 'string' ? msg : 'Erro ao editar informações');
    },
  });

  const getShortName = (fullName?: string | null) => {
    if (!fullName) return 'Visitante';
    const names = fullName.trim().split(' ');
    if (names.length === 1) {
      return names[0].length > 20 ? `${names[0].substring(0, 17)}...` : names[0];
    }
    const firstName = names[0];
    const secondName = names[1];
    const combined = `${firstName} ${secondName}`;
    if (combined.length > 25) {
      return firstName.length > 15
        ? `${firstName.substring(0, 12)}...`
        : `${firstName} ${secondName.substring(0, 8)}...`;
    }
    return combined;
  };

  const handleFotoClick = () => fileInputRef.current?.click();

  const handleFotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setAlertType('error');
      setAlertMessage('Por favor, selecione um arquivo de imagem válido (JPG, PNG, WEBP).');
      setShowAlert(true);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setAlertType('warning');
      setAlertMessage('O arquivo é muito grande!\nO tamanho máximo permitido é de 5MB.');
      setShowAlert(true);
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    const previousFoto = foto;
    setFoto(previewUrl);

    try {
      const data = await userApi.uploadAvatar(file);
      URL.revokeObjectURL(previewUrl);
      setFoto(data.url);
      setTimestamp(Date.now());
      await refresh();
      setAlertType('success');
      setAlertMessage('Foto de perfil atualizada com sucesso!');
      setShowAlert(true);
    } catch (err) {
      URL.revokeObjectURL(previewUrl);
      setFoto(previousFoto);
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Erro ao atualizar foto. Tente novamente.';
      setAlertType('error');
      setAlertMessage(typeof msg === 'string' ? msg : 'Erro ao atualizar foto.');
      setShowAlert(true);
    }
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeEdit || !emailEdit) {
      setError('Preencha todos os campos');
      return;
    }
    if (!validateEmail(emailEdit)) {
      setError('Digite um E-mail válido!');
      return;
    }
    setError('');
    updateMutation.mutate({ name: nomeEdit, email: emailEdit });
  };

  const handleEncerrarConta = async (password: string) => {
    try {
      await deleteAccount(password);
      await logout();
      navigate('/');
    } catch (err) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Erro ao encerrar conta';
      throw new Error(typeof msg === 'string' ? msg : 'Erro ao encerrar conta');
    }
  };

  if (isLoading) {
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
        <h1 className="text-[#4E2010] absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold">Perfil</h1>
        <div className="w-[72px]" />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative bg-[#292929]/80 p-5 sm:p-6 md:p-8 rounded-2xl shadow-lg mb-6 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#5C3A1E]/50 to-transparent rounded-t-2xl pointer-events-none" />
        <div className="flex flex-col items-center mb-6 relative">
          <button
            type="button"
            onClick={user ? handleFotoClick : undefined}
            aria-label="Alterar foto de perfil"
            className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C9A882] rounded-full"
          >
            <ProfileAvatar
              foto={foto}
              nivel={fidelidadeInfo.nivel}
              size="large"
              timestamp={timestamp}
              imagemBorda={fidelidadeInfo.imagemBorda}
              usarBordaCustomizada={true}
              showLevelBadge={false}
            />
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFotoChange} />
          </button>

          <h2
            className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mt-4 text-center wrap-break-word"
            title={user?.name || ''}
          >
            {getShortName(user?.name)}
          </h2>
          <p className="text-white/70 text-sm mt-1">Level {xpInfo.nivel}</p>
        </div>

        {user && (
          <div className="flex justify-center gap-4 sm:gap-6 md:gap-8 mb-6">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#5C3A1E] flex items-center justify-center mb-2">
                <Star className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-white font-bold text-sm sm:text-base">{pontos}</span>
              <span className="text-white/60 text-[10px] sm:text-xs">Pontos</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#5C3A1E] flex items-center justify-center mb-2">
                <Trophy className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-white font-bold text-sm sm:text-base">{conquistasDesbloqueadas}</span>
              <span className="text-white/60 text-[10px] sm:text-xs">Conquistas</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#5C3A1E] flex items-center justify-center mb-2">
                <Crown className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="text-white font-bold text-sm sm:text-base">
                {rankingPosition ? `${rankingPosition}°` : '-'}
              </span>
              <span className="text-white/60 text-[10px] sm:text-xs text-center leading-tight">
                Posição no
                <br />
                Ranking
              </span>
            </div>
          </div>
        )}

        {user && (
          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <button
              type="button"
              onClick={() => navigate('/perfil#conquistas')}
              className="w-full sm:w-auto min-w-[170px] bg-[#5C3A1E] text-white py-3 px-6 rounded-full hover:bg-[#4a2e17] transition text-sm font-semibold shadow-md flex items-center justify-center gap-2"
            >
              <Award size={18} />
              Conquistas
            </button>
            <button
              type="button"
              onClick={() => navigate('/ranking')}
              className="w-full sm:w-auto min-w-[170px] bg-[#5C3A1E] text-white py-3 px-6 rounded-full hover:bg-[#4a2e17] transition text-sm font-semibold shadow-md flex items-center justify-center gap-2"
            >
              <BarChart3 size={18} />
              Ranking
            </button>
            <button
              type="button"
              onClick={() => {
                setModalAberto(true);
                setEmailEdit(user.email || '');
                setNomeEdit(user.name || '');
              }}
              className="w-full sm:w-auto min-w-[170px] bg-[#5C3A1E] text-white py-3 px-6 rounded-full hover:bg-[#4a2e17] transition text-sm font-semibold shadow-md flex items-center justify-center gap-2"
            >
              <PencilIcon size={18} />
              Editar Perfil
            </button>
          </div>
        )}

        {user && (
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate('/');
              }}
              className="cursor-pointer flex items-center gap-2 text-sm font-semibold text-white/60 px-5 py-2 rounded-lg border border-white/10 hover:border-red-400/50 hover:text-red-400 hover:bg-red-400/5 transition-all duration-200"
            >
              <LogOut size={15} />
              Sair da conta
            </button>
            <button
              type="button"
              onClick={() => setModalEncerrarAberto(true)}
              className="cursor-pointer text-white/25 text-xs hover:text-red-500/70 hover:underline underline-offset-2 transition-colors duration-200"
            >
              Encerrar conta
            </button>
          </div>
        )}
      </motion.section>

      {user && (
        <motion.section
          id="conquistas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-10"
        >
          <ConquistasList conquistas={conquistas} loading={loadingConquistas} pontosUsuario={pontos} />
        </motion.section>
      )}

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

      <AnimatePresence>
        {modalAberto && user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setModalAberto(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md bg-[#2a1810] p-6 rounded-2xl shadow-2xl border border-[#C9A882]/20"
              onClick={e => e.stopPropagation()}
            >
              <form onSubmit={handleUpdate}>
                <h2 className="text-xl font-bold mb-5 text-center text-[#C9A882]">Editar Perfil</h2>

                {error && (
                  <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label htmlFor="nome-input" className="text-xs text-white/70 mb-1 block">
                      Nome
                    </label>
                    <input
                      id="nome-input"
                      type="text"
                      placeholder="Seu nome"
                      value={nomeEdit}
                      className="w-full px-4 py-3 rounded-xl border border-[#C9A882]/30 bg-black/40 text-white placeholder:text-white/30 focus:border-[#C9A882] focus:outline-none transition"
                      onChange={e => setNomeEdit(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email-input" className="text-xs text-white/70 mb-1 block">
                      E-mail
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      placeholder="seu@email.com"
                      value={emailEdit}
                      onChange={e => setEmailEdit(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#C9A882]/30 bg-black/40 text-white placeholder:text-white/30 focus:border-[#C9A882] focus:outline-none transition"
                      required
                    />
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setModalAberto(false)}
                    className="flex-1 px-5 py-3 rounded-xl bg-black/40 text-white hover:bg-black/60 transition font-semibold border border-white/10"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={updateMutation.isPending}
                    className="flex-1 px-5 py-3 rounded-xl bg-[#4E2010] text-white hover:bg-[#3b180c] transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                  >
                    {updateMutation.isPending ? (
                      <>
                        <Loader2 className="animate-spin inline w-4 h-4 mr-2" />
                        Salvando...
                      </>
                    ) : (
                      'Salvar'
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <EncerrarContaModal
        isOpen={modalEncerrarAberto}
        onClose={() => setModalEncerrarAberto(false)}
        onConfirm={handleEncerrarConta}
        userName={user?.name || undefined}
      />

      {!user && <PopupLogin />}

      {showAlert && (
        <PopupFeedback title="GBC Coffee" message={alertMessage} type={alertType} onClose={() => setShowAlert(false)} />
      )}
    </main>
  );
}
