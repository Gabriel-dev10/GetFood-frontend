import { UserRound } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { conquistaApi } from '@/entities/conquista/api/conquista-api';
import { calcularNivelConquistas } from '@/shared/lib/nivel-system';
import ProfileAvatar from './ProfileAvatar';

interface UserBadgeProps {
  name?: string | null;
  image?: string | null;
}

export default function UserBadge({ name, image }: UserBadgeProps) {
  const [nivel, setNivel] = useState(1);
  const [imagemBorda, setImagemBorda] = useState<string | undefined>();

  useEffect(() => {
    const fetchNivel = async () => {
      try {
        const conquistas = await conquistaApi.list();
        const conquistasDesbloqueadas = conquistas.filter(c => c.desbloqueada).length;
        const nivelInfo = calcularNivelConquistas(conquistasDesbloqueadas);
        setNivel(nivelInfo.nivel);
        setImagemBorda(nivelInfo.imagemBorda);
      } catch (error) {
        console.error('Erro ao buscar nível:', error);
      }
    };

    fetchNivel();
  }, []);

  return (
    <Link to="/perfil" className="flex items-center gap-2 group cursor-pointer">
      {image ? (
        <ProfileAvatar
          foto={image}
          nivel={nivel}
          size="small"
          showLevelBadge={false}
          imagemBorda={imagemBorda}
          usarBordaCustomizada={true}
        />
      ) : (
        <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 group-hover:bg-[#ff7043] group-hover:text-white transition">
          {name ? name.charAt(0).toUpperCase() : <UserRound size={18} />}
        </div>
      )}

      <span className="text-sm font-medium text-[#4E2010] group-hover:text-white transition hidden sm:block">
        {name ?? 'Usuário'}
      </span>
    </Link>
  );
}
