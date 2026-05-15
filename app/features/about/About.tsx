import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Code2,
  Bot,
  Brain,
  Server,
  Layers,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
  LucideIcon
} from 'lucide-react';
import { fadeInSubindo, containerEscalonado } from '@/shared/utils/animations';
import { INFO_PESSOAL, FORMACOES } from '@/shared/utils/constants';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { SectionBackground } from '@/shared/components/SectionBackground';

interface CategoriaSkill {
  icone: LucideIcon;
  titulo: string;
  tags: string[];
}

const CATEGORIAS: CategoriaSkill[] = [
  {
    icone: Bot,
    titulo: 'Automação RPA / IPA',
    tags: ['Python', 'Playwright', 'Selenium', 'Requests', 'PyAutoGUI', 'PyWinAuto', 'N8N']
  },
  {
    icone: Code2,
    titulo: 'Back-end',
    tags: ['Python', 'Flask', 'FastAPI', 'Swagger', 'Postman', 'JWT', 'Flask-SQLAlchemy']
  },
  {
    icone: Database,
    titulo: 'Análise de Dados',
    tags: ['Pandas', 'NumPy', 'Matplotlib', 'SciPy', 'Statsmodels', 'PySpark', 'Power BI']
  },
  {
    icone: Brain,
    titulo: 'IA & Machine Learning',
    tags: ['Anthropic API', 'Maritaca', 'TensorFlow', 'PyTorch', 'Churn Prediction']
  },
  {
    icone: Server,
    titulo: 'Banco de Dados',
    tags: ['PostgreSQL', 'MySQL', 'Neon', 'SQL']
  },
  {
    icone: Layers,
    titulo: 'Arquitetura & Práticas',
    tags: ['MVC', 'Monolítica', 'REST API', 'Clean Code', 'Git', 'GitHub']
  }
];

const ITENS_POR_PAGINA_SKILLS = 6;
const MAX_TAGS_VISIVEIS = 6;
const ITENS_POR_PAGINA_FORMACAO = 6;

// Seção "Sobre mim" com texto pessoal, grid de skills e grid de formação.
export function About() {
  function rolarPara(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="sobre" className="relative py-32">
      <SectionBackground variante="orbital-canto" rotuloHud="// SOBRE_MIM.MD" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-10 md:gap-12">
          <div className="col-span-12 md:col-span-5">
            <SectionHeader
              numero="02"
              tag="SOBRE MIM"
              titulo={
                <>
                  Propósito e<br />
                  <span className="texto-gradiente">trajetória.</span>
                </>
              }
              link={{
                texto: 'Falar comigo',
                aoClicar: () => rolarPara('contato')
              }}
            />

            <div className="mt-8 space-y-8">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-destaque">
                  [ PROPÓSITO ]
                </span>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-texto-suave md:text-lg">
                  <p>{INFO_PESSOAL.proposito}</p>
                  <p>{INFO_PESSOAL.propositoTecnico}</p>
                </div>
              </div>

              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.3em] text-destaque">
                  [ TRAJETÓRIA ]
                </span>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-texto-suave md:text-lg">
                  <p>{INFO_PESSOAL.trajetoria}</p>
                  <p>{INFO_PESSOAL.trajetoriaExtra}</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={containerEscalonado}
            className="col-span-12 md:col-span-7"
          >
            <GridPaginado
              rotulo="[ STACK & HABILIDADES ]"
              itens={CATEGORIAS}
              itensPorPagina={ITENS_POR_PAGINA_SKILLS}
              colunasLg={3}
              renderItem={(categoria) => (
                <CategoriaSkillCard
                  key={categoria.titulo}
                  categoria={categoria}
                />
              )}
            />

            <div className="mt-10">
              <GridPaginado
                rotulo="[ FORMAÇÃO ]"
                itens={FORMACOES}
                itensPorPagina={ITENS_POR_PAGINA_FORMACAO}
                colunasLg={3}
                renderItem={(formacao) => (
                  <FormacaoCard key={formacao.titulo} formacao={formacao} />
                )}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface GridPaginadoProps<T> {
  rotulo: string;
  itens: T[];
  itensPorPagina: number;
  colunasLg: 3 | 4;
  renderItem: (item: T) => React.ReactNode;
}

// Grid responsivo com paginação automática se ultrapassar o limite por página.
function GridPaginado<T>({
  rotulo,
  itens,
  itensPorPagina,
  colunasLg,
  renderItem
}: GridPaginadoProps<T>) {
  const [pagina, setPagina] = useState(0);
  const totalPaginas = Math.ceil(itens.length / itensPorPagina);
  const temPaginacao = totalPaginas > 1;
  const inicio = pagina * itensPorPagina;
  const visiveis = itens.slice(inicio, inicio + itensPorPagina);

  const classeColunas =
    colunasLg === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div>
      <motion.div
        variants={fadeInSubindo}
        className="mb-4 flex items-center justify-between"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          {rotulo}
        </span>

        {temPaginacao && (
          <ControlesPaginacao
            pagina={pagina}
            total={totalPaginas}
            aoMudar={setPagina}
          />
        )}
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={pagina}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.35 }}
          className={`grid gap-3 ${classeColunas}`}
        >
          {visiveis.map(renderItem)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

interface ControlesPaginacaoProps {
  pagina: number;
  total: number;
  aoMudar: (pagina: number) => void;
}

// Setas e dots para navegar entre páginas.
function ControlesPaginacao({ pagina, total, aoMudar }: ControlesPaginacaoProps) {
  function anterior() {
    aoMudar(pagina === 0 ? total - 1 : pagina - 1);
  }

  function proximo() {
    aoMudar((pagina + 1) % total);
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={anterior}
        aria-label="Página anterior"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-borda text-texto-suave transition-colors hover:border-destaque hover:text-destaque"
      >
        <ChevronLeft size={14} />
      </button>

      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, indice) => (
          <button
            key={indice}
            onClick={() => aoMudar(indice)}
            aria-label={`Ir para página ${indice + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              indice === pagina ? 'w-6 bg-destaque' : 'w-1.5 bg-borda'
            }`}
          />
        ))}
      </div>

      <button
        onClick={proximo}
        aria-label="Próxima página"
        className="flex h-8 w-8 items-center justify-center rounded-full border border-borda text-texto-suave transition-colors hover:border-destaque hover:text-destaque"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

interface CategoriaSkillCardProps {
  categoria: CategoriaSkill;
}

// Card de skill: header uniforme + chips ancorados ao topo (sem buraco).
function CategoriaSkillCard({ categoria }: CategoriaSkillCardProps) {
  const { icone: Icone, titulo, tags } = categoria;
  const visiveis = tags.slice(0, MAX_TAGS_VISIVEIS);
  const restantes = tags.length - visiveis.length;

  return (
    <motion.article
      variants={fadeInSubindo}
      className="flex h-full flex-col rounded-2xl border border-borda bg-superficie/60 p-5 backdrop-blur-sm"
    >
      <header className="mb-4 flex min-h-[44px] items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destaque/10 text-destaque">
          <Icone size={18} strokeWidth={1.8} />
        </div>
        <h3 className="text-sm font-semibold leading-tight text-texto">
          {titulo}
        </h3>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {visiveis.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-borda bg-elevada/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-texto-suave"
          >
            {tag}
          </span>
        ))}
        {restantes > 0 && (
          <span
            className="rounded-md border border-destaque/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-destaque"
            style={{
              background:
                'linear-gradient(135deg, rgba(96,165,250,0.18) 0%, rgba(129,140,248,0.14) 100%)'
            }}
          >
            +{restantes}
          </span>
        )}
      </div>
    </motion.article>
  );
}

interface FormacaoCardProps {
  formacao: {
    titulo: string;
    instituicao: string;
    periodo: string;
  };
}

// Card de formação com layout horizontal: ícone à esquerda, info à direita.
function FormacaoCard({ formacao }: FormacaoCardProps) {
  return (
    <motion.article
      variants={fadeInSubindo}
      className="flex h-full items-start gap-4 rounded-2xl border border-borda bg-superficie/60 p-5 backdrop-blur-sm"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-destaque/10 text-destaque">
        <GraduationCap size={18} strokeWidth={1.8} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="text-sm font-semibold leading-tight text-texto">
          {formacao.titulo}
        </h3>
        <p className="text-xs text-texto-suave">{formacao.instituicao}</p>
        <span className="mt-1 inline-block w-fit rounded-md border border-destaque/40 bg-destaque/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-destaque">
          {formacao.periodo}
        </span>
      </div>
    </motion.article>
  );
}