import { Project } from '@/shared/models/Project';

// Lista de exemplo usada quando a API do GitHub falha (firewall, rate limit, offline).
export const PROJETOS_FALLBACK: Project[] = [
  {
    id: 1,
    nome: 'rpa-mala-direta',
    descricao:
      'Automação E2E para geração e protocolo de peças padronizadas em escala nacional, com cobertura para toda a base de clientes.',
    linguagem: 'Python',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['rpa', 'python', 'playwright'],
    atualizadoEm: '2025-04-10T12:00:00Z'
  },
  {
    id: 2,
    nome: 'ila-backend',
    descricao:
      'Back-end e API de scoring conectando front-end à Anthropic API para análise documental, com churn prediction.',
    linguagem: 'Python',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['flask', 'anthropic', 'machine-learning'],
    atualizadoEm: '2025-03-22T09:00:00Z'
  },
  {
    id: 3,
    nome: 'analise-dados-juridicos',
    descricao:
      'Pipelines de ETL e análises exploratórias com Pandas, Matplotlib e PySpark para suporte à decisão.',
    linguagem: 'Jupyter Notebook',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['pandas', 'etl', 'analise-de-dados'],
    atualizadoEm: '2025-02-15T14:00:00Z'
  },
  {
    id: 4,
    nome: 'bots-grandes-plataformas',
    descricao:
      'Automações para fluxos críticos em grandes plataformas, com padronização de exceções e monitoramento.',
    linguagem: 'Python',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['rpa', 'selenium', 'monitoring'],
    atualizadoEm: '2025-01-30T10:00:00Z'
  },
  {
    id: 5,
    nome: 'api-rest-flask',
    descricao:
      'API REST com Flask, Swagger e autenticação JWT para suporte a automações internas.',
    linguagem: 'Python',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['flask', 'rest-api', 'jwt'],
    atualizadoEm: '2025-01-12T16:00:00Z'
  },
  {
    id: 6,
    nome: 'data-lake-enem',
    descricao:
      'Data Lake do ENEM com arquitetura Bronze/Silver/Gold a partir de dados abertos do MEC.',
    linguagem: 'Python',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['data-lake', 'pyspark', 'azure'],
    atualizadoEm: '2024-12-08T11:00:00Z'
  },
  {
    id: 7,
    nome: 'portifolio',
    descricao:
      'Portfólio pessoal em React + TypeScript + Vite com Tailwind, animações Framer Motion e integração com GitHub.',
    linguagem: 'TypeScript',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['react', 'typescript', 'tailwind'],
    atualizadoEm: '2025-05-10T20:00:00Z'
  },
  {
    id: 8,
    nome: 'churn-prediction-litigancia',
    descricao:
      'Modelo de churn prediction aplicado à identificação de padrões de litigância recorrente.',
    linguagem: 'Python',
    estrelas: 0,
    forks: 0,
    urlRepositorio: 'https://github.com/Tanus-Henrique',
    urlDemo: null,
    topicos: ['machine-learning', 'churn', 'data-science'],
    atualizadoEm: '2024-11-20T15:00:00Z'
  }
];