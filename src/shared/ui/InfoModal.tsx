import { motion } from 'framer-motion';
import type React from 'react';
import { FaCreditCard, FaMoneyBillWave } from 'react-icons/fa';
import { SiPix } from 'react-icons/si';
import { GBC_INFO } from '@/shared/constants';

interface InfoModalProps {
  showInfo: boolean;
  abaAtiva: 'Sobre' | 'Horario' | 'Pagamento';
  setAbaAtiva: (aba: 'Sobre' | 'Horario' | 'Pagamento') => void;
  horarios: Record<string, string>;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ showInfo, abaAtiva, setAbaAtiva, horarios, onClose }) => {
  if (!showInfo) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      aria-labelledby="info-modal-title"
      role="dialog"
      aria-modal="true"
    >
      <motion.div
        className="relative bg-[#2a1810] text-white rounded-3xl shadow-2xl w-full max-w-lg flex flex-col mx-auto border border-[#C9A882]/10 overflow-hidden max-h-[90vh]"
        initial={{ scale: 0.9, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 30, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="relative px-4 sm:px-6 pt-6 sm:pt-8 pb-4 sm:pb-6 bg-linear-to-r from-[#C9A882] to-[#b89670] rounded-t-3xl">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 sm:top-4 right-3 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#4E2010]/70 hover:text-[#4E2010] bg-[#4E2010]/10 hover:bg-[#4E2010]/20 rounded-full transition-all duration-200 focus:outline-none"
            aria-label="Fechar modal"
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              role="img"
              aria-label="Fechar"
            >
              <title>Fechar</title>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <h2 id="info-modal-title" className="text-lg sm:text-2xl font-bold tracking-tight text-[#4E2010] pr-8">
            Informações
          </h2>
        </div>

        <div className="flex px-3 sm:px-6 gap-1.5 sm:gap-3 mt-3 sm:mt-4 mb-4 sm:mb-6">
          {(['Sobre', 'Horario', 'Pagamento'] as const).map(aba => (
            <button
              key={aba}
              type="button"
              onClick={() => setAbaAtiva(aba)}
              className={`flex-1 py-2.5 sm:py-3 px-1 sm:px-4 text-xs sm:text-sm font-semibold text-center rounded-lg sm:rounded-xl transition-all duration-200 focus:outline-none whitespace-nowrap ${
                abaAtiva === aba
                  ? 'bg-[#C9A882] text-[#4E2010] shadow-lg shadow-[#C9A882]/30'
                  : 'bg-[#4E2010]/20 text-[#C9A882]/70 hover:bg-[#4E2010]/30 hover:text-[#C9A882]'
              }`}
              aria-current={abaAtiva === aba ? 'page' : undefined}
            >
              {aba.charAt(0).toUpperCase() + aba.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="flex-1 px-4 sm:px-6 pb-6 sm:pb-8 overflow-y-auto overflow-x-hidden scrollbar-thin">
          {abaAtiva === 'Sobre' && (
            <div className="space-y-4 sm:space-y-6 animate-fadeIn">
              <div className="flex items-center gap-3 sm:gap-5 p-4 sm:p-5 bg-[#4E2010]/20 rounded-xl sm:rounded-2xl backdrop-blur-sm">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
                  <img
                    src={GBC_INFO.logo}
                    alt={`Logo ${GBC_INFO.nome}`}
                    className="rounded-full object-cover shadow-xl ring-2 ring-[#C9A882]/30 w-full h-full"
                  />
                </div>
                <div>
                  <span className="text-lg sm:text-xl font-bold tracking-tight text-[#C9A882]">{GBC_INFO.nome}</span>
                  <p className="text-xs sm:text-sm text-white/50 mt-1">{GBC_INFO.descricao}</p>
                </div>
              </div>

              <a
                href={GBC_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-6 py-3.5 sm:py-4 text-white bg-linear-to-r from-pink-500 to-purple-600 rounded-xl sm:rounded-2xl focus:outline-none hover:from-pink-600 hover:to-purple-700 transition-all duration-200 shadow-lg"
              >
                <span className="font-semibold text-sm sm:text-base">Siga no Instagram</span>
              </a>

              <div className="p-4 sm:p-5 bg-[#4E2010]/20 rounded-xl sm:rounded-2xl backdrop-blur-sm">
                <h3 className="font-semibold text-sm sm:text-base text-[#C9A882]/80 mb-2.5">Endereço</h3>
                <p className="text-sm sm:text-base leading-relaxed text-white/70">
                  {GBC_INFO.endereco.linha1}
                  <br />
                  {GBC_INFO.endereco.linha2}
                  <br />
                  <span className="text-white/50 text-xs sm:text-sm">{GBC_INFO.endereco.complemento}</span>
                </p>
              </div>
            </div>
          )}

          {abaAtiva === 'Horario' && (
            <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
              {Object.entries(horarios).map(([dia, hora]) => (
                <div
                  key={dia}
                  className="flex justify-between items-center p-3 sm:p-4 bg-[#4E2010]/20 rounded-lg sm:rounded-xl hover:bg-[#4E2010]/30 transition-all duration-200"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#C9A882]/60"></div>
                    <span className="font-medium text-sm sm:text-base text-white">{dia}</span>
                  </div>
                  <span
                    className={`font-semibold px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm ${
                      hora === 'Fechado' ? 'bg-red-500/20 text-red-400' : 'bg-[#C9A882]/20 text-[#C9A882]'
                    }`}
                  >
                    {hora}
                  </span>
                </div>
              ))}
            </div>
          )}

          {abaAtiva === 'Pagamento' && (
            <div className="space-y-2.5 sm:space-y-3 animate-fadeIn">
              {[
                {
                  nome: 'Dinheiro',
                  icon: <FaMoneyBillWave className="text-green-400 text-xl sm:text-2xl" />,
                  iconBg: 'bg-green-500/10',
                },
                {
                  nome: 'Pix',
                  icon: <SiPix className="text-teal-400 text-xl sm:text-2xl" />,
                  iconBg: 'bg-teal-500/10',
                },
                {
                  nome: 'Cartão de débito',
                  icon: <FaCreditCard className="text-blue-400 text-xl sm:text-2xl" />,
                  iconBg: 'bg-blue-500/10',
                },
                {
                  nome: 'Cartão de crédito',
                  icon: <FaCreditCard className="text-slate-400 text-xl sm:text-2xl" />,
                  iconBg: 'bg-slate-500/10',
                },
              ].map(({ nome, icon, iconBg }) => (
                <div
                  key={nome}
                  className="flex items-center gap-3 sm:gap-5 p-4 sm:p-5 bg-[#4E2010]/20 rounded-xl sm:rounded-2xl border border-[#C9A882]/10 hover:bg-[#4E2010]/30 transition-all duration-200"
                >
                  <div
                    className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 ${iconBg} rounded-lg sm:rounded-xl shrink-0`}
                  >
                    {icon}
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-white">{nome}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InfoModal;
