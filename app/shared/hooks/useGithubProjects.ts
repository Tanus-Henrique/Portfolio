import { useEffect, useState } from 'react';
import { Project } from '@/shared/models/Project';
import { buscarRepositorios } from '@/shared/services/githubService';

interface EstadoProjetos {
  projetos: Project[];
  carregando: boolean;
  erro: string | null;
}

// Busca e gerencia o estado dos projetos do GitHub.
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
      } catch (excecao) {
        if (!cancelado) {
          const mensagem =
            excecao instanceof Error ? excecao.message : 'Erro desconhecido.';
          setEstado({ projetos: [], carregando: false, erro: mensagem });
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