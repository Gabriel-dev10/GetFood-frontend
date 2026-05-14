import { motion } from 'framer-motion';
import { BadgeCheck, Ban, BookOpen, CreditCard, FileSignature, Gavel, Gift, Info, User, X } from 'lucide-react';
import type React from 'react';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

interface TermosUsoModalProps {
  showModal: boolean;
  onClose: () => void;
}

const TermosUsoModal: React.FC<TermosUsoModalProps> = ({ showModal, onClose }) => {
  useBodyScrollLock(showModal);

  if (!showModal) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 pb-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      aria-labelledby="termos-modal-title"
      role="dialog"
      aria-modal="true"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <motion.div
        className="relative bg-[#2a1810] text-white rounded-3xl shadow-2xl w-full max-w-lg flex flex-col mx-auto border border-[#C9A882]/10 overflow-hidden max-h-[calc(100vh-14rem)]"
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
            className="cursor-pointer absolute top-3 sm:top-4 right-3 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-[#4E2010]/70 hover:text-[#4E2010] bg-[#4E2010]/10 hover:bg-[#4E2010]/20 rounded-full transition-all duration-200 focus:outline-none"
            aria-label="Fechar modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/20 rounded-xl">
              <FileSignature className="w-5 h-5 sm:w-6 sm:h-6 text-[#4E2010]" />
            </div>
            <div>
              <h2 id="termos-modal-title" className="text-lg sm:text-2xl font-bold tracking-tight text-[#4E2010] pr-8">
                Termos de Uso
              </h2>
              <p className="text-xs sm:text-sm text-[#4E2010]/70 mt-0.5">
                Atualizado em {new Date().toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 px-2 sm:px-6 py-3 sm:py-6 overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-[#C9A882]/30 scrollbar-track-transparent hover:scrollbar-thumb-[#C9A882]/50">
          <div className="space-y-6">
            <section>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                Bem-vindo ao <span className="font-semibold text-[#dcbd8f]">.GetFood</span> e{' '}
                <span className="font-semibold text-[#dcbd8f]">GBC Coffee</span>! Ao utilizar nosso aplicativo e
                serviços, você concorda com os seguintes termos e condições.
              </p>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <BadgeCheck className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">1. Aceitação dos Termos</h3>
              </div>
              <p className="text-sm sm:text-base text-white/70">
                Ao criar uma conta ou utilizar qualquer funcionalidade do aplicativo, você declara ter lido,
                compreendido e aceito estes Termos de Uso e nossa Política de Privacidade.
              </p>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <User className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">2. Cadastro e Conta de Usuário</h3>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-white/70 list-disc list-inside">
                <li>Você deve fornecer informações verdadeiras, precisas e atualizadas</li>
                <li>É sua responsabilidade manter a confidencialidade da senha</li>
                <li>Você é responsável por todas as atividades realizadas em sua conta</li>
                <li>Notifique-nos imediatamente sobre qualquer uso não autorizado</li>
                <li>Não é permitido criar múltiplas contas para a mesma pessoa</li>
                <li>Contas podem ser suspensas ou encerradas em caso de violação</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Gavel className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">3. Uso Adequado do Serviço</h3>
              </div>
              <ul className="list-disc list-inside ml-4 space-y-1 text-sm sm:text-base text-white/70">
                <li>Usar o serviço apenas para finalidades legais e autorizadas</li>
                <li>Respeitar os direitos de outros usuários</li>
                <li>Fornecer informações precisas</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">4. Pedidos e Pagamentos</h3>
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm sm:text-base text-white/70">
                <li>Preços podem ser alterados sem aviso prévio</li>
                <li>Você deve pagar pelo pedido antes ou no momento da entrega/retirada</li>
                <li>Aceitamos as formas de pagamento descritas no aplicativo</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Gift className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">
                  5. Programa de Pontos e Recompensas
                </h3>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-white/70 list-disc list-inside">
                <li>Pontos são acumulados conforme compras realizadas</li>
                <li>Pontos não têm valor monetário e não são transferíveis</li>
                <li>Pontos podem expirar conforme indicado no aplicativo</li>
                <li>Reservamos o direito de modificar ou encerrar o programa</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Ban className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">6. Condutas Proibidas</h3>
              </div>
              <ul className="list-disc list-inside ml-4 space-y-1 text-sm sm:text-base text-white/70">
                <li>Usar o serviço para atividades ilegais ou fraudulentas</li>
                <li>Tentar acessar contas de outros usuários</li>
                <li>Interferir no funcionamento do aplicativo</li>
                <li>Fazer engenharia reversa ou copiar o código</li>
                <li>Enviar spam ou conteúdo malicioso</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">7. Propriedade Intelectual</h3>
              </div>
              <p className="text-sm sm:text-base text-white/70">
                Todo o conteúdo do aplicativo é propriedade do .GetFood e GBC Coffee ou de seus licenciadores.
              </p>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">8. Limitação de Responsabilidade</h3>
              </div>
              <ul className="list-disc list-inside ml-4 space-y-1 text-sm sm:text-base text-white/70">
                <li>Interrupções, erros ou falhas no serviço</li>
                <li>Perda de dados ou informações</li>
                <li>Danos indiretos ou consequenciais</li>
                <li>Ações de terceiros</li>
              </ul>
            </section>

            <section className="bg-linear-to-r from-[#C9A882]/10 to-[#dcbd8f]/10 rounded-xl p-4 sm:p-5 border border-[#C9A882]/20">
              <h3 className="text-base sm:text-lg font-semibold text-[#C9A882] mb-2">Dúvidas sobre os Termos?</h3>
              <p className="text-sm sm:text-base text-white/70">
                Entre em contato conosco através da aba "Sobre" nas Informações do aplicativo.
              </p>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TermosUsoModal;
