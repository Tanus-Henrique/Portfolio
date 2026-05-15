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
      className="relative flex items-center overflow-clip pb-12 pt-20 sm:pb-20 sm:pt-28 md:min-h-screen md:pb-0 md:pt-32"
    >
      <ParticulasFundo />
      <ConstelacaoMobile />
      <GeometricShapes />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute left-2 top-24 z-10 hidden flex-col items-center gap-2 sm:flex sm:left-5 sm:top-28 sm:gap-3 md:left-6 md:top-32"
      >
        <span className="font-mono text-xs text-muted sm:text-sm">01</span>
        <span className="h-20 w-px bg-gradient-to-b from-borda to-transparent sm:h-32 md:h-40" />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-3 sm:gap-12 sm:px-6 md:grid-cols-12 md:px-10 md:pb-16">
        <div className="z-10 min-w-0 md:col-span-7">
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
            className="mt-5 break-words text-[clamp(1.85rem,10vw,4.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-texto lg:whitespace-nowrap lg:text-7xl"
          >
            {INFO_PESSOAL.primeiroNome}{' '}
            <span className="texto-gradiente">{INFO_PESSOAL.sobrenome}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-6 max-w-xl text-base leading-snug text-texto sm:text-lg md:text-2xl"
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
            className="mt-5 flex h-7 items-center font-mono text-sm text-texto-suave sm:text-base md:text-lg"
          >
            <span className="mr-2 text-destaque">{'>'}</span>
            <span className="truncate">{cargoDigitado}</span>
            <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-destaque" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mt-8 flex flex-col items-stretch gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center"
          >
            <button
              onClick={() => rolarPara('projetos')}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full gradiente-destaque px-5 py-3 text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/40 min-[400px]:w-auto sm:px-7 sm:py-3.5"
            >
              Ver Projetos
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>

            <button
              onClick={() => rolarPara('contato')}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-borda bg-superficie/40 px-5 py-3 text-sm font-medium text-texto backdrop-blur-sm transition-all hover:border-destaque hover:text-destaque min-[400px]:w-auto sm:px-7 sm:py-3.5"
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

interface NoConstelacao {
  x: number;
  y: number;
  raio: number;
  halo: boolean;
  delay: number;
}

// 5 estrelas principais do Cruzeiro do Sul + 4 estrelas ambiente espalhadas.
const NOS_CONSTELACAO: NoConstelacao[] = [
  { x: 76, y: 8, raio: 3, halo: true, delay: 0 },
  { x: 60, y: 30, raio: 2.5, halo: true, delay: 0.5 },
  { x: 92, y: 33, raio: 2.5, halo: true, delay: 1.0 },
  { x: 70, y: 44, raio: 1.2, halo: false, delay: 1.4 },
  { x: 78, y: 68, raio: 3.5, halo: true, delay: 1.8 },
  { x: 14, y: 22, raio: 1.2, halo: false, delay: 0.8 },
  { x: 24, y: 78, raio: 1, halo: false, delay: 1.6 },
  { x: 48, y: 92, raio: 1.5, halo: false, delay: 2.2 },
  { x: 8, y: 55, raio: 1, halo: false, delay: 2.6 }
];

const CONEXOES_CONSTELACAO: [number, number][] = [
  [0, 4],
  [1, 2]
];

// Constelação Cruzeiro do Sul: 5 estrelas formando cruz + 4 estrelas ambiente.
function ConstelacaoMobile() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden md:hidden"
      aria-hidden
    >
      <div
        className="absolute -right-16 -top-20 h-[360px] w-[360px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--destaque) / 0.28) 0%, transparent 65%)',
          filter: 'blur(70px)'
        }}
      />
      <div
        className="absolute -bottom-20 -left-20 h-[300px] w-[300px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--deco-indigo) / 0.22) 0%, transparent 60%)',
          filter: 'blur(80px)'
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {CONEXOES_CONSTELACAO.map(([de, para], i) => (
          <motion.line
            key={i}
            x1={NOS_CONSTELACAO[de].x}
            y1={NOS_CONSTELACAO[de].y}
            x2={NOS_CONSTELACAO[para].x}
            y2={NOS_CONSTELACAO[para].y}
            stroke="rgb(var(--destaque) / 0.45)"
            strokeWidth={1}
            strokeDasharray="0.8 1"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.6 + i * 0.4, ease: 'easeOut' }}
          />
        ))}
      </svg>

      {NOS_CONSTELACAO.map((no, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: `${no.x}%`,
            top: `${no.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          {no.halo && (
            <motion.span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                width: no.raio * 9,
                height: no.raio * 9,
                background:
                  'radial-gradient(circle, rgb(var(--destaque-suave) / 0.6) 0%, transparent 70%)',
                filter: 'blur(2px)'
              }}
              animate={{ opacity: [0.3, 0.85, 0.3], scale: [1, 1.25, 1] }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                delay: no.delay,
                ease: 'easeInOut'
              }}
            />
          )}
          <motion.span
            className="relative block rounded-full bg-destaque"
            style={{
              width: no.raio * 2,
              height: no.raio * 2,
              boxShadow:
                '0 0 6px rgb(var(--destaque-suave) / 0.95), 0 0 12px rgb(var(--destaque) / 0.6)'
            }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: no.delay,
              ease: 'easeInOut'
            }}
          />
        </div>
      ))}
    </div>
  );
}

// Partículas luminosas que sobem lentamente pelo hero.
function ParticulasFundo() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      {PARTICULAS.map((particula, indice) => (
        <span
          key={indice}
          className="absolute rounded-full bg-destaque"
          style={{
            left: particula.esquerda,
            width: particula.tamanho,
            height: particula.tamanho,
            opacity: particula.opacidade,
            boxShadow:
              '0 0 10px rgb(var(--destaque) / 0.85), 0 0 20px rgb(var(--destaque) / 0.45)',
            animation: `subirParticula ${particula.duracao} linear infinite`,
            animationDelay: particula.delay
          }}
        />
      ))}
    </div>
  );
}