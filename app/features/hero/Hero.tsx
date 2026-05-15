import { motion } from 'framer-motion';
import { ArrowRight, Mail, Github, Linkedin } from 'lucide-react';
import { INFO_PESSOAL, LINKS_SOCIAIS, CARGOS_HERO } from '@/shared/utils/constants';

import { useTypingEffect } from '@/shared/hooks/useTypingEffect';
import { GeometricShapes } from '@/features/hero/components/GeometricShapes';

// Seção principal de apresentação com nome, cargos rotativos e composição visual.
export function Hero() {
  const cargoDigitado = useTypingEffect({ textos: CARGOS_HERO });

  function rolarPara(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 md:pt-32"
    >
      <ParticulasFundo />
      <GeometricShapes />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute left-6 top-32 z-10 hidden flex-col items-center gap-3 md:flex"
      >
        <span className="font-mono text-sm text-muted">01</span>
        <span className="h-40 w-px bg-gradient-to-b from-borda to-transparent" />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 pb-16 md:grid-cols-12 md:px-10">
        <div className="z-10 md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2"
          >
            <span className="marca-secao">{INFO_PESSOAL.taglineHero}</span>
            <span className="ml-1 inline-block h-3 w-[2px] animate-pulse bg-destaque" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 whitespace-nowrap text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] text-texto sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {INFO_PESSOAL.primeiroNome}{' '}
            <span className="texto-gradiente">{INFO_PESSOAL.sobrenome}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 max-w-xl text-lg leading-snug text-texto sm:text-xl md:text-2xl"
          >
            Transformo <span className="text-destaque">dados</span> em decisões
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>e{' '}
            <span className="text-destaque">código</span> em soluções reais.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
            className="mt-5 flex h-7 items-center font-mono text-base text-texto-suave md:text-lg"
          >
            <span className="mr-2 text-destaque">{'>'}</span>
            <span>{cargoDigitado}</span>
            <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-destaque" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => rolarPara('projetos')}
              className="group inline-flex items-center gap-2 rounded-full gradiente-destaque px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/40"
            >
              Ver Projetos
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={() => rolarPara('contato')}
              className="group inline-flex items-center gap-2 rounded-full border border-borda bg-superficie/40 px-7 py-3.5 text-sm font-medium text-texto backdrop-blur-sm transition-all hover:border-destaque hover:text-destaque"
            >
              Entrar em Contato
              <Mail size={16} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-8 flex items-center gap-4"
          >
            <LinkSocial href={LINKS_SOCIAIS.github} rotulo="GitHub">
              <Github size={18} />
            </LinkSocial>
            <LinkSocial href={LINKS_SOCIAIS.linkedin} rotulo="LinkedIn">
              <Linkedin size={18} />
            </LinkSocial>
            <LinkSocial href={`mailto:${LINKS_SOCIAIS.email}`} rotulo="Email">
              <Mail size={18} />
            </LinkSocial>
          </motion.div>
        </div>

        <div className="hidden md:col-span-5 md:block" />
      </div>
    </section>
  );
}

interface LinkSocialProps {
  href: string;
  rotulo: string;
  children: React.ReactNode;
}

// Link de ícone social com hover azul.
function LinkSocial({ href, rotulo, children }: LinkSocialProps) {
  const ehExterno = href.startsWith('http');
  return (
    <a
      href={href}
      target={ehExterno ? '_blank' : undefined}
      rel={ehExterno ? 'noopener noreferrer' : undefined}
      aria-label={rotulo}
      className="text-texto-suave transition-colors hover:text-destaque"
    >
      {children}
    </a>
  );
}

interface ParticulaConfig {
  esquerda: string;
  delay: string;
  duracao: string;
  tamanho: number;
  opacidade: number;
}

const PARTICULAS: ParticulaConfig[] = [
  { esquerda: '8%', delay: '0s', duracao: '14s', tamanho: 2, opacidade: 0.5 },
  { esquerda: '17%', delay: '3s', duracao: '18s', tamanho: 3, opacidade: 0.7 },
  { esquerda: '26%', delay: '6s', duracao: '12s', tamanho: 2, opacidade: 0.4 },
  { esquerda: '34%', delay: '1s', duracao: '20s', tamanho: 4, opacidade: 0.8 },
  { esquerda: '42%', delay: '8s', duracao: '15s', tamanho: 2, opacidade: 0.5 },
  { esquerda: '52%', delay: '4s', duracao: '16s', tamanho: 3, opacidade: 0.6 },
  { esquerda: '60%', delay: '11s', duracao: '13s', tamanho: 2, opacidade: 0.5 },
  { esquerda: '70%', delay: '2s', duracao: '19s', tamanho: 3, opacidade: 0.7 },
  { esquerda: '82%', delay: '7s', duracao: '14s', tamanho: 2, opacidade: 0.4 },
  { esquerda: '92%', delay: '9s', duracao: '17s', tamanho: 3, opacidade: 0.6 }
];

// Partículas luminosas que sobem lentamente pelo hero.
function ParticulasFundo() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {PARTICULAS.map((particula, indice) => (
        <span
          key={indice}
          className="absolute rounded-full bg-destaque"
          style={{
            left: particula.esquerda,
            width: particula.tamanho,
            height: particula.tamanho,
            opacity: particula.opacidade,
            boxShadow: '0 0 10px rgba(96,165,250,0.8), 0 0 20px rgba(96,165,250,0.4)',
            animation: `subirParticula ${particula.duracao} linear infinite`,
            animationDelay: particula.delay
          }}
        />
      ))}
    </div>
  );
}