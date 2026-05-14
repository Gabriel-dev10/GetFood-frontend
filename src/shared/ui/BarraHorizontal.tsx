import { useState } from 'react';
import ListaProdutos from '@/entities/recompensa/ui/ListaProdutos';

type Categoria = 'Café' | 'Lanches' | 'Salgados' | 'Bebidas' | 'Biscoitos';

export default function BarraHorizontal() {
  const categorias: Categoria[] = ['Café', 'Lanches', 'Salgados', 'Bebidas', 'Biscoitos'];
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<Categoria>('Café');

  return (
    <>
      <div className="flex bg-[#E6C697] rounded-2xl p-1.5 mb-4 gap-1 overflow-x-auto sm:overflow-x-visible shadow-[0_6px_18px_rgba(0,0,0,0.22)]">
        {categorias.map(cat => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoriaSelecionada(cat)}
            className={`shrink-0 sm:flex-1 px-5 sm:px-0 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
              categoriaSelecionada === cat
                ? 'bg-[#5C3A1E] text-white shadow-md'
                : 'text-[#3E1E0A]/80 hover:bg-[#3E1E0A]/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <ListaProdutos categoria={categoriaSelecionada} />
    </>
  );
}
