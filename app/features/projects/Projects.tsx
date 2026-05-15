import { motion } from 'framer-motion';
import { Loader2, AlertCircle, ArrowRight } from 'lucide-react';
import { useGithubProjects } from '@/shared/hooks/useGithubProjects';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { LINKS_SOCIAIS, USUARIO_GITHUB } from '@/shared/utils/constants';
import { fadeInSubindo, containerEscalonado } from '@/shared/utils/animations';
import { SectionBackground } from '@/shared/components/SectionBackground';

const LIMITE_PROJETOS = 8;

// Seção de projetos com heading no topo e grid 4x2 de repositórios do GitHub.
export function Projects() {
  const { projetos, carregando, erro } = useGithubProjects(USUARIO_GITHUB);
  const destaques = projetos.slice(0, LIMITE_PROJETOS);

  return (
    <section id="projetos" className="relative overflow-clip py-16 sm:py-20 md:py-32">
      <SectionBackground variante="rede-constelacao" rotuloHud="// PROJECTS_GRID.SVG" />

      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-12 items-end gap-x-0 gap-y-6 md:gap-8"
        >
          <div className="col-span-12 md:col-span-8">
            <div className="mb-5 flex items-center gap-3">
              <span className="font-mono text-sm text-muted">04</span>
              <span className="text-muted">—</span>
              <span className="marca-secao">PROJETOS</span>
            </div>
            <h2 className="titulo-heading text-texto">
              Soluções reais,
              <br className="hidden sm:inline" />{' '}
              resultados <span className="texto-gradiente">reais.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-texto-suave md:text-lg">
              Repositórios atualizados em tempo real do meu GitHub, incluindo
              atividades da pós-graduação em Engenharia de Dados.
            </p>
          </div>

          <div className="col-span-12 md:col-span-4 md:flex md:justify-end">
            <a
              href={LINKS_SOCIAIS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-texto underline underline-offset-4 transition-colors hover:text-destaque"
            >
              Ver todos no GitHub
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>

        <div className="mt-12">
          {carregando && (
            <div className="flex items-center justify-center gap-3 py-20 text-texto-suave">
              <Loader2 className="animate-spin text-destaque" size={24} />
              <span>Carregando projetos...</span>
            </div>
          )}

          {erro && !carregando && (
            <div className="flex items-center gap-3 rounded-2xl border border-red-500/30 bg-red-500/5 p-6 text-texto-suave">
              <AlertCircle className="text-red-400" size={24} />
              <span>Não foi possível carregar os projetos: {erro}</span>
            </div>
          )}

          {!carregando && !erro && destaques.length > 0 && (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={containerEscalonado}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {destaques.map((projeto, indice) => (
                <motion.div key={projeto.id} variants={fadeInSubindo}>
                  <ProjectCard projeto={projeto} indice={indice} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {!carregando && !erro && destaques.length === 0 && (
            <p className="py-16 text-center text-texto-suave">
              Nenhum projeto público encontrado ainda.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}