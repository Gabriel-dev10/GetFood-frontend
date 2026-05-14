import { motion } from 'framer-motion';
import { Archive, Cookie, Eye, Info, KeyRound, Server, User, Users, X } from 'lucide-react';
import type React from 'react';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

interface PoliticaPrivacidadeModalProps {
  showModal: boolean;
  onClose: () => void;
}

const PoliticaPrivacidadeModal: React.FC<PoliticaPrivacidadeModalProps> = ({ showModal, onClose }) => {
  useBodyScrollLock(showModal);

  if (!showModal) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 pb-32"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      aria-labelledby="politica-modal-title"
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
              <User className="w-5 h-5 sm:w-6 sm:h-6 text-[#4E2010]" />
            </div>
            <div>
              <h2
                id="politica-modal-title"
                className="text-lg sm:text-2xl font-bold tracking-tight text-[#4E2010] pr-8"
              >
                Política de Privacidade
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
                A <span className="font-semibold text-[#dcbd8f]">.GetFood</span> e o{' '}
                <span className="font-semibold text-[#dcbd8f]">GBC Coffee</span> levam a sua privacidade a sério. Esta
                Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações
                pessoais quando você utiliza nossos serviços.
              </p>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Server className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">1. Informações que Coletamos</h3>
              </div>
              <div className="space-y-2 text-sm sm:text-base text-white/70">
                <p>
                  <strong className="text-[#dcbd8f]">Informações de Cadastro:</strong> Nome, e-mail, telefone, CPF e
                  senha criptografada.
                </p>
                <p>
                  <strong className="text-[#dcbd8f]">Informações de Uso:</strong> Como você navega e interage com nosso
                  aplicativo.
                </p>
              </div>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">2. Como Usamos Suas Informações</h3>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-white/70 list-disc list-inside">
                <li>Autenticar sua conta e garantir segurança</li>
                <li>Melhorar nossos serviços e experiência do usuário</li>
                <li>Gerar programa de pontos e recompensas</li>
                <li>Cumprir obrigações legais e regulatórias</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <KeyRound className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">3. Proteção e Segurança</h3>
              </div>
              <div className="space-y-2 text-sm sm:text-base text-white/70">
                <p>Implementamos medidas de segurança técnicas e organizacionais para proteger seus dados:</p>
                <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                  <li>Criptografia de senhas e dados sensíveis</li>
                  <li>Conexão segura via HTTPS/SSL</li>
                  <li>Acesso restrito aos dados por funcionários autorizados</li>
                  <li>Backups regulares e seguros</li>
                  <li>Monitoramento contínuo de segurança</li>
                </ul>
              </div>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">
                  4. Compartilhamento de Informações
                </h3>
              </div>
              <div className="space-y-2 text-sm sm:text-base text-white/70">
                <p>Não vendemos suas informações pessoais. Podemos compartilhar dados apenas com:</p>
                <ul className="list-disc list-inside ml-4 space-y-1 mt-2">
                  <li>Provedores de serviços necessários para operação (ex: hospedagem)</li>
                  <li>Autoridades legais quando exigido por lei</li>
                  <li>Parceiros com seu consentimento explícito</li>
                </ul>
              </div>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">5. Seus Direitos (LGPD)</h3>
              </div>
              <ul className="space-y-2 text-sm sm:text-base text-white/70 list-disc list-inside">
                <li>Acessar e revisar seus dados pessoais</li>
                <li>Corrigir informações incompletas ou incorretas</li>
                <li>Solicitar a exclusão de seus dados</li>
                <li>Revogar consentimento a qualquer momento</li>
                <li>Portabilidade dos seus dados</li>
                <li>Opor-se ao processamento de dados</li>
              </ul>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Cookie className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">6. Cookies e Tecnologias</h3>
              </div>
              <p className="text-sm sm:text-base text-white/70">
                Utilizamos cookies e tecnologias similares para melhorar sua experiência, manter você conectado e
                analisar o uso do aplicativo.
              </p>
            </section>

            <section className="bg-[#4E2010]/20 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-2 mb-3">
                <Archive className="w-5 h-5 text-[#C9A882]" />
                <h3 className="text-base sm:text-lg font-semibold text-[#C9A882]">7. Retenção de Dados</h3>
              </div>
              <p className="text-sm sm:text-base text-white/70">
                Mantemos suas informações apenas pelo tempo necessário para cumprir as finalidades descritas nesta
                política, ou conforme exigido por lei.
              </p>
            </section>

            <section className="bg-linear-to-r from-[#C9A882]/10 to-[#dcbd8f]/10 rounded-xl p-4 sm:p-5 border border-[#C9A882]/20">
              <h3 className="text-base sm:text-lg font-semibold text-[#C9A882] mb-2">Dúvidas sobre Privacidade?</h3>
              <p className="text-sm sm:text-base text-white/70">
                Entre em contato conosco através da aba "Sobre" nas Informações do aplicativo ou visite-nos pessoalmente
                no GBC Coffee, Av. Roberto Silveira, 2082 - Flamengo, Maricá - RJ.
              </p>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PoliticaPrivacidadeModal;
