import type React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PoliticaPrivacidadeModal from '@/shared/ui/PoliticaPrivacidadeModal';
import TermosUsoModal from '@/shared/ui/TermosUsoModal';

interface FooterProps {
  onContatoClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onContatoClick }) => {
  const navigate = useNavigate();
  const [showPolitica, setShowPolitica] = useState(false);
  const [showTermos, setShowTermos] = useState(false);

  const handleContatoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onContatoClick) {
      onContatoClick();
    } else {
      navigate('/?contato=true');
    }
  };

  return (
    <footer className="mt-auto pt-4 pb-20 md:pb-24 lg:pb-20 px-4 border-t border-[#4E2010]/20">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-col gap-3 items-center justify-center lg:flex-row lg:justify-between lg:items-center lg:gap-4">
          <nav className="order-1 lg:order-2" aria-label="Links do rodapé">
            <div className="flex flex-row flex-wrap gap-x-3 gap-y-2 items-center justify-center text-center sm:gap-x-4 lg:gap-6">
              <button
                type="button"
                onClick={e => {
                  e.preventDefault();
                  setShowPolitica(true);
                }}
                className="text-[#4E2010] text-[11px] sm:text-xs lg:text-sm hover:text-[#5C3A1E] transition-colors active:text-[#3b180c] cursor-pointer font-medium whitespace-nowrap"
                aria-label="Política de Privacidade"
              >
                Política de Privacidade
              </button>
              <button
                type="button"
                onClick={e => {
                  e.preventDefault();
                  setShowTermos(true);
                }}
                className="text-[#4E2010] text-[11px] sm:text-xs lg:text-sm hover:text-[#5C3A1E] transition-colors active:text-[#3b180c] cursor-pointer font-medium whitespace-nowrap"
                aria-label="Termos de Uso"
              >
                Termos de Uso
              </button>
              <button
                type="button"
                onClick={handleContatoClick}
                className="text-[#4E2010] text-[11px] sm:text-xs lg:text-sm hover:text-[#5C3A1E] transition-colors active:text-[#3b180c] cursor-pointer font-medium whitespace-nowrap"
                aria-label="Contato"
              >
                Contato
              </button>
            </div>
          </nav>

          <div className="text-center lg:text-left order-2 lg:order-1 mt-1 lg:mt-0">
            <p className="text-[#4E2010]/70 text-[10px] sm:text-xs lg:text-sm leading-tight">
              {new Date().getFullYear()}
              <sup>©</sup> .GetFood | Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>

      <PoliticaPrivacidadeModal showModal={showPolitica} onClose={() => setShowPolitica(false)} />
      <TermosUsoModal showModal={showTermos} onClose={() => setShowTermos(false)} />
    </footer>
  );
};

export default Footer;
