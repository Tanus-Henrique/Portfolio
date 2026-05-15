import { useEffect, useState } from 'react';
import { Project } from '@/shared/models/Project';
import { buscarRepositorios } from '@/shared/services/githubService';
import { PROJETOS_FALLBACK } from '@/shared/utils/projetosFallback';

interface EstadoProjetos {
  projetos: Project[];
  carregando: boolean;
  erro: string | null;
}

// Busca projetos do GitHub; usa fallback mockado quando a API falha.
export function useGithubProjects(usuario: string): EstadoProjetos {
  const [estado, setEstado] = useState<EstadoProjetos>({
    projetos: [],
    carregando: true,
    erro: null
  });

  useEffect(() => {
    let cancelado = false;

    async function carregar() {
      try {
        const dados = await buscarRepositorios(usuario);
        if (!cancelado) {
          setEstado({ projetos: dados, carregando: false, erro: null });
        }
      } catch (_excecao) {
        if (!cancelado) {
          // Mantém UX ao falhar (sem rede/firewall/rate-limit) com dados de exemplo.
          setEstado({
            projetos: PROJETOS_FALLBACK,
            carregando: false,
            erro: null
          });
        }
      }
    }

    carregar();
    return () => {
      cancelado = true;
    };
  }, [usuario]);

  return estado;
}