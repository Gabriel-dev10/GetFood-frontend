import { Home, Star, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function NavBottom() {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;

  const menuItems = [
    { id: 'cardapio', label: 'Cardápio', icon: Home, href: '/' },
    { id: 'pontos', label: 'Pontos', icon: Star, href: '/pag-pontos' },
    { id: 'perfil', label: 'Perfil', icon: User, href: '/perfil' },
  ];

  const getActiveId = () => {
    if (pathname === '/' || pathname.startsWith('/cadastrar')) return 'cardapio';
    if (pathname.startsWith('/pag-pontos') || pathname.startsWith('/ranking')) return 'pontos';
    if (pathname.startsWith('/perfil')) return 'perfil';
    return 'cardapio';
  };

  const activeId = getActiveId();

  return (
    <div className="fixed bottom-3 left-4 right-4 max-w-md sm:max-w-lg md:max-w-xl mx-auto z-40">
      <div className="bg-[#3E1E0A] px-4 sm:px-6 py-2 sm:py-2.5 text-white rounded-full flex justify-around items-end shadow-xl">
        {menuItems.map(({ id, label, icon: Icon, href }) => {
          const isActive = activeId === id;
          return (
            <button
              type="button"
              key={id}
              onClick={() => navigate(href)}
              className="flex flex-col items-center justify-center flex-1 relative"
            >
              {isActive ? (
                <div className="flex flex-col items-center -mt-6 sm:-mt-7">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#3E1E0A] border-[3px] border-[#dcbd8f] flex items-center justify-center shadow-lg">
                    <Icon className="text-[#C9A882] w-6 h-6 sm:w-7 sm:h-7" />
                  </div>
                  <span className="text-[10px] sm:text-xs leading-none mt-1 text-white font-medium">{label}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center py-2">
                  <Icon className="text-white/70 w-[22px] h-[22px] sm:w-6 sm:h-6" />
                  <span className="text-[10px] sm:text-xs leading-none mt-1 text-white/70">{label}</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
