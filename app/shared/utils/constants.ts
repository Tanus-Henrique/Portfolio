import { Experience } from '@/shared/models/Experience';

export const USUARIO_GITHUB = 'Tanus-Henrique';

export const LINKS_SOCIAIS = {
  github: 'https://github.com/Tanus-Henrique',
  linkedin: 'https://www.linkedin.com/in/tanus-henrique',
  email: 'tanushenrique2@gmail.com'
};

export const INFO_PESSOAL = {
  primeiroNome: 'Tânus',
  sobrenome: 'Henrique',
  nomeCompleto: 'Tânus Henrique Leal Corrêa',
  cargo: 'Assistente de Desenvolvimento',
  empresa: 'Queiroz Cavalcanti Advocacia',
  localizacao: 'Recife, PE — Brasil',
  taglineHero: 'OLÁ, MUNDO. EU SOU',
  fraseHero: 'Transformo dados em decisões e código em soluções reais.',
  descricaoHero:
    'Analista de Sistemas e Desenvolvedor focado em automação RPA/IPA, back-end Python e análise de dados.',
  proposito:
    'Utilizo dados para tomar decisões inteligentes e crio automações que eliminam trabalho manual em rotinas repetitivas — entregando mais tempo para o que realmente exige raciocínio crítico.',
  propositoTecnico:
    'Atuo há 1,5 ano com Automação RPA/IPA, Back-end Python e Análise de Dados. Desenho pipelines end-to-end com logs estruturados, monitoramento, tratamento de exceções e integração de IA quando aplicável.',
  trajetoria:
    'Comecei como Jovem Aprendiz Administrativo na Queiroz Cavalcanti Advocacia. Com foco, estudo e dedicação, evoluí para Estagiário de Desenvolvimento e, depois, fui efetivado como Assistente.',
  trajetoriaExtra:
    'Uma trajetória construída com resiliência e entrega consistente — características que carrego em cada projeto que assumo.'
};

export const CARGOS_HERO = [
  'Desenvolvedor de Automações RPA/IPA',
  'Desenvolvedor Back-end Python',
  'Analista de Dados',
  'Engenheiro de Dados em formação',
  'Transformando ideias em soluções reais'
];

export const EXPERIENCIAS: Experience[] = [
  {
    id: 'qc-assistente',
    cargo: 'Assistente de Desenvolvimento',
    empresa: 'Queiroz Cavalcanti Advocacia',
    logo: '/logos/queiroz-cavalcanti.png',
    periodo: '2025 — Atual',
    descricao:
      'Desenvolvimento e manutenção de soluções RPA/IPA para o contencioso. Desenho de pipelines end-to-end com logs estruturados, monitoramento, tratamento de exceções e reprocesso. Responsável por APIs internas e integração de IA aos fluxos.',
    tecnologias: [
      'Python',
      'Playwright',
      'Flask',
      'JWT',
      'PostgreSQL',
      'Anthropic',
      'Pandas',
      'Git'
    ],
    atual: true
  },
  {
    id: 'qc-estagio',
    cargo: 'Estagiário de Desenvolvimento — Núcleo de Operações',
    empresa: 'Queiroz Cavalcanti Advocacia',
    logo: '/logos/queiroz-cavalcanti.png',
    periodo: '2024 — 2025',
    descricao:
      'Criação e evolução de automações para rotinas jurídicas e administrativas. Extração, estruturação e saneamento de dados para consumo analítico, refatoração de robôs legados e construção de relatórios e dashboards.',
    tecnologias: [
      'Python',
      'Playwright',
      'Selenium',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Power BI',
      'SQL'
    ],
    atual: false
  }
];

export const FORMACOES = [
  {
    titulo: 'Pós-graduação em Engenharia de Dados',
    instituicao: 'Cesar School',
    periodo: '2026 — 2027'
  },
  {
    titulo: 'Análise e Desenvolvimento de Sistemas',
    instituicao: 'Faculdade Senac',
    periodo: '2023 — 2025'
  },
  {
    titulo: 'Domínio Digital 4.0 (CDD4.0)',
    instituicao: 'Softex / UECE',
    periodo: '2024'
  }
];

export const SECOES_NAV = [
  { id: 'inicio', rotulo: 'Início', numero: '01' },
  { id: 'sobre', rotulo: 'Sobre', numero: '02' },
  { id: 'experiencia', rotulo: 'Experiência', numero: '03' },
  { id: 'projetos', rotulo: 'Projetos', numero: '04' },
  { id: 'contato', rotulo: 'Contato', numero: '05' }
];