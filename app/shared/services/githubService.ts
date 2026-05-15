import { Project } from '@/shared/models/Project';

const URL_BASE_GITHUB = 'https://api.github.com';

interface RepoGithubBruto {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

// Busca repositórios públicos do usuário, filtrando forks e arquivados.
export async function buscarRepositorios(usuario: string): Promise<Project[]> {
  const resposta = await fetch(
    `${URL_BASE_GITHUB}/users/${usuario}/repos?sort=updated&per_page=100`,
    {
      headers: { Accept: 'application/vnd.github.mercy-preview+json' }
    }
  );

  if (!resposta.ok) {
    throw new Error(`Falha ao buscar repositórios (status ${resposta.status})`);
  }

  const repositorios: RepoGithubBruto[] = await resposta.json();

  return repositorios
    .filter((repo) => !repo.fork && !repo.archived)
    .map(mapearRepoParaProjeto);
}

// Converte o formato bruto da API do GitHub para o modelo interno.
function mapearRepoParaProjeto(repo: RepoGithubBruto): Project {
  return {
    id: repo.id,
    nome: repo.name,
    descricao: repo.description ?? 'Sem descrição disponível.',
    linguagem: repo.language,
    estrelas: repo.stargazers_count,
    forks: repo.forks_count,
    urlRepositorio: repo.html_url,
    urlDemo: repo.homepage && repo.homepage.length > 0 ? repo.homepage : null,
    topicos: repo.topics ?? [],
    atualizadoEm: repo.updated_at
  };
}