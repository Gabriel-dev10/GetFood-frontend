import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Loader2, X } from 'lucide-react';
import { useState } from 'react';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

interface EncerrarContaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (password: string) => Promise<void>;
  userName?: string;
}

export default function EncerrarContaModal({ isOpen, onClose, onConfirm, userName }: EncerrarContaModalProps) {
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  useBodyScrollLock(isOpen);

  const handleConfirm = async () => {
    if (!password.trim()) {
      setError('Por favor, insira sua senha');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await onConfirm(password);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Senha incorreta. Tente novamente.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  const handleClose = () => {
    setPassword('');
    setError('');
    setShowPassword(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center"
          onClick={handleClose}
          style={{
            top: '-10px',
            left: '-10px',
            right: '-10px',
            bottom: '-10px',
            width: 'calc(100vw + 20px)',
            height: 'calc(100vh + 20px)',
            position: 'fixed',
            margin: 0,
            padding: '10px 14px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={e => e.stopPropagation()}
            className="w-full max-w-md bg-[#2a1810] p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-lg relative max-h-[95vh] overflow-y-auto mx-3 sm:mx-0"
          >
            <button
              type="button"
              onClick={handleClose}
              className="cursor-pointer absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 flex items-center justify-center text-[#C9A882]/60 hover:text-[#C9A882] hover:bg-white/5 rounded-full transition-all z-10 disabled:opacity-40"
              disabled={loading}
            >
              <X size={18} className="sm:w-5 sm:h-5" />
            </button>

            <h2 className="text-xl sm:text-2xl font-bold text-center text-[#C9A882] mb-4 sm:mb-6 pr-6">
              Encerrar Conta
            </h2>

            <div className="bg-red-900/20 border border-red-500/30 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
              <p className="text-white text-center text-xs sm:text-sm leading-relaxed">
                <strong className="text-red-400">⚠ Atenção!</strong> Esta ação é <strong>irreversível</strong>.
                {userName && (
                  <>
                    <br />A sua conta será permanentemente excluída.
                  </>
                )}
              </p>
            </div>

            <div className="bg-[#4E2010]/20 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
              <p className="text-gray-300 text-xs sm:text-sm mb-2 sm:mb-3 font-semibold">Você perderá:</p>
              <ul className="text-white text-xs sm:text-sm space-y-1.5 sm:space-y-2">
                <li className="flex items-start">
                  <span className="text-[#dcbd8f] mr-2">•</span>
                  <span>Todos os seus dados pessoais</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#dcbd8f] mr-2">•</span>
                  <span>Histórico de pedidos e cupons</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#dcbd8f] mr-2">•</span>
                  <span>Títulos de fidelidade e conquistas</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#dcbd8f] mr-2">•</span>
                  <span>Acesso a promoções e benefícios</span>
                </li>
              </ul>
            </div>

            <div className="mb-4 sm:mb-6">
              <label htmlFor="confirm-password" className="block text-white text-xs sm:text-sm mb-2">
                Digite sua <strong className="text-[#dcbd8f] underline">senha</strong> para confirmar:
              </label>
              <div className="relative">
                <input
                  id="confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Digite sua senha"
                  disabled={loading}
                  className="bg-[#4E2010]/30 w-full px-3 sm:px-4 py-2.5 sm:py-3 pr-10 sm:pr-12 rounded-lg sm:rounded-xl text-white text-sm placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-[#C9A882]/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="cursor-pointer absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition disabled:opacity-50"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {error && <p className="text-red-400 text-xs sm:text-sm mt-2">{error}</p>}
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={loading}
                className="cursor-pointer flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border-2 border-[#C9A882]/40 text-[#C9A882] hover:bg-[#C9A882]/10 transition-all font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={loading || !password.trim()}
                className="cursor-pointer flex-1 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl bg-red-600 text-white hover:bg-red-700 transition-all font-semibold text-sm disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin mr-2" size={18} />
                    Encerrando...
                  </>
                ) : (
                  'Encerrar Conta'
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
