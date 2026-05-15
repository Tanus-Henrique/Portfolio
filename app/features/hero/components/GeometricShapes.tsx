import { useState, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useTransform
} from 'framer-motion';

const RAIO_PROXIMIDADE = 360;

// Composição visual do hero: núcleo TH e sistema orbital tipo galáxia.
export function GeometricShapes() {
  const [pulsar, setPulsar] = useState(false);
  const [proximo, setProximo] = useState(false);
  const refContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function aoMover(evento: MouseEvent) {
      const elemento = refContainer.current;
      if (!elemento) return;
      const retangulo = elemento.getBoundingClientRect();
      const cx = retangulo.left + retangulo.width / 2;
      const cy = retangulo.top + retangulo.height / 2;
      const distancia = Math.hypot(evento.clientX - cx, evento.clientY - cy);
      setProximo(distancia < RAIO_PROXIMIDADE);
    }

    window.addEventListener('mousemove', aoMover);
    return () => window.removeEventListener('mousemove', aoMover);
  }, []);

  return (
    <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[58vw] items-center justify-center overflow-visible md:flex">
      <AuraFundo />

      <div
        ref={refContainer}
        className="relative h-[640px] w-[640px] origin-center"
      >
        <AneisConcentricos />
        <SistemaOrbital pulsar={pulsar} proximo={proximo} />
        <NucleoCentralTH onHoverChange={setPulsar} />
        <IndicadoresHud />
      </div>
    </div>
  );
}

// Glows radiais difusos no fundo.
function AuraFundo() {
  return (
    <>
      <div
        className="absolute h-[720px] w-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--destaque) / 0.28) 0%, rgb(var(--destaque) / 0.1) 40%, transparent 70%)',
          filter: 'blur(70px)'
        }}
      />
      <motion.div
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-[460px] w-[460px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--deco-indigo) / 0.28) 0%, transparent 65%)',
          filter: 'blur(90px)'
        }}
      />
    </>
  );
}

// Três anéis concêntricos: um sólido e dois tracejados.
function AneisConcentricos() {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, ease: 'easeOut' }}
      viewBox="-320 -320 640 640"
      className="absolute inset-0 h-full w-full overflow-visible"
    >
      <circle
        cx={0}
        cy={0}
        r={200}
        fill="none"
        stroke="rgb(var(--destaque) / 0.35)"
        strokeWidth={1}
      />
      <circle
        cx={0}
        cy={0}
        r={150}
        fill="none"
        stroke="rgb(var(--destaque) / 0.5)"
        strokeWidth={1}
        strokeDasharray="3 6"
      />
      <circle
        cx={0}
        cy={0}
        r={108}
        fill="none"
        stroke="rgb(var(--destaque) / 0.6)"
        strokeWidth={1}
        strokeDasharray="2 5"
      />
    </motion.svg>
  );
}

interface SistemaOrbitalProps {
  pulsar: boolean;
  proximo: boolean;
}

// Sistema tipo galáxia: 3 órbitas cruzadas com planetas em posições e
// velocidades variadas. Acelera quando o mouse se aproxima da composição.
function SistemaOrbital({ pulsar, proximo }: SistemaOrbitalProps) {
  return (
    <motion.svg
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.8, ease: 'easeOut', delay: 0.3 }}
      viewBox="-320 -320 640 640"
      className="absolute inset-0 h-full w-full overflow-visible"
    >
      <defs>
        <radialGradient id="haloPonto" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgb(var(--destaque-suave))" />
          <stop offset="40%" stopColor="rgb(var(--destaque) / 0.65)" />
          <stop offset="100%" stopColor="rgb(var(--destaque) / 0)" />
        </radialGradient>

        <filter id="brilhoForte" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <Orbita
        rx={295}
        ry={108}
        rotacao={-25}
        cor="rgb(var(--destaque-suave) / 0.6)"
        velocidadeBase={10}
        velocidadeProximo={70}
        planetas={[
          { angulo: 0, raio: 7, principal: true },
          { angulo: 180, raio: 4 }
        ]}
        pulsar={pulsar}
        proximo={proximo}
      />

      <Orbita
        rx={285}
        ry={100}
        rotacao={25}
        cor="rgb(var(--deco-indigo-claro) / 0.55)"
        velocidadeBase={-8}
        velocidadeProximo={-60}
        planetas={[
          { angulo: 0, raio: 6, principal: true },
          { angulo: 200, raio: 4 },
          { angulo: 90, raio: 3 }
        ]}
        pulsar={pulsar}
        proximo={proximo}
      />

      <Orbita
        rx={245}
        ry={245}
        rotacao={0}
        cor="rgb(var(--destaque) / 0.4)"
        velocidadeBase={14}
        velocidadeProximo={90}
        planetas={[
          { angulo: 60, raio: 5 },
          { angulo: 240, raio: 3 }
        ]}
        pulsar={pulsar}
        proximo={proximo}
      />
    </motion.svg>
  );
}

interface PlanetaConfig {
  angulo: number;
  raio: number;
  principal?: boolean;
}

interface OrbitaProps {
  rx: number;
  ry: number;
  rotacao: number;
  cor: string;
  velocidadeBase: number;
  velocidadeProximo: number;
  planetas: PlanetaConfig[];
  pulsar: boolean;
  proximo: boolean;
}

// Órbita estática com planetas correndo ao longo da trajetória.
function Orbita({
  rx,
  ry,
  rotacao,
  cor,
  velocidadeBase,
  velocidadeProximo,
  planetas,
  pulsar,
  proximo
}: OrbitaProps) {
  return (
    <g transform={`rotate(${rotacao})`}>
      <ellipse
        cx={0}
        cy={0}
        rx={rx}
        ry={ry}
        fill="none"
        stroke={cor}
        strokeWidth={1.2}
      />
      {planetas.map((planeta, indice) => (
        <Planeta
          key={indice}
          rx={rx}
          ry={ry}
          anguloInicial={planeta.angulo}
          raio={planeta.raio}
          principal={planeta.principal}
          velocidadeBase={velocidadeBase}
          velocidadeProximo={velocidadeProximo}
          pulsar={pulsar}
          proximo={proximo}
        />
      ))}
    </g>
  );
}

interface PlanetaProps {
  rx: number;
  ry: number;
  anguloInicial: number;
  raio: number;
  principal?: boolean;
  velocidadeBase: number;
  velocidadeProximo: number;
  pulsar: boolean;
  proximo: boolean;
}

// Planeta correndo ao longo da trajetória; acelera quando o mouse se aproxima.
function Planeta({
  rx,
  ry,
  anguloInicial,
  raio,
  principal,
  velocidadeBase,
  velocidadeProximo,
  pulsar,
  proximo
}: PlanetaProps) {
  const angulo = useMotionValue(anguloInicial);
  const velocidadeAtual = useRef(velocidadeBase);
  const velocidadeAlvo = proximo ? velocidadeProximo : velocidadeBase;

  useAnimationFrame((_t, delta) => {
    // suaviza a transição entre velocidade base e próxima
    velocidadeAtual.current +=
      (velocidadeAlvo - velocidadeAtual.current) * Math.min(1, delta / 200);
    angulo.set(angulo.get() + (delta / 1000) * velocidadeAtual.current);
  });

  const x = useTransform(angulo, (a) => rx * Math.cos((a * Math.PI) / 180));
  const y = useTransform(angulo, (a) => ry * Math.sin((a * Math.PI) / 180));

  return (
    <>
      <motion.circle
        cx={x}
        cy={y}
        r={raio * 5}
        fill="url(#haloPonto)"
        animate={{ opacity: pulsar ? [0.6, 1, 0.6] : [0.4, 0.85, 0.4] }}
        transition={{
          duration: pulsar ? 1.2 : 3,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      <motion.circle
        cx={x}
        cy={y}
        fill={principal ? 'rgb(var(--texto))' : 'rgb(var(--destaque-suave))'}
        filter="url(#brilhoForte)"
        animate={{ r: pulsar ? raio * 1.4 : raio }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </>
  );
}

interface NucleoCentralTHProps {
  onHoverChange: (ativo: boolean) => void;
}

// Núcleo central TH; emite hover para acelerar as elipses orbitais.
function NucleoCentralTH({ onHoverChange }: NucleoCentralTHProps) {
  return (
    <div className="absolute left-1/2 top-1/2 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
      <motion.span
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeOut' }}
        className="absolute h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--destaque) / 0.45) 0%, transparent 60%)'
        }}
      />
      <motion.span
        animate={{ scale: [1, 1.55, 1], opacity: [0.25, 0, 0.25] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: 'easeOut',
          delay: 0.7
        }}
        className="absolute h-full w-full rounded-full border border-destaque/40"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.12 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        onHoverStart={() => onHoverChange(true)}
        onHoverEnd={() => onHoverChange(false)}
        data-interativo
        className="group pointer-events-auto relative flex h-32 w-32 cursor-pointer items-center justify-center rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgb(var(--superficie) / 0.85) 0%, rgb(var(--fundo) / 0.95) 70%, rgb(var(--fundo)) 100%)',
          boxShadow:
            '0 0 60px rgb(var(--destaque) / 0.5), inset 0 0 40px rgb(var(--destaque) / 0.3), inset 0 0 0 1px rgb(var(--destaque) / 0.5)'
        }}
      >
        <motion.span
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative font-mono text-4xl font-extrabold tracking-tight texto-gradiente transition-transform duration-500 group-hover:scale-110"
          style={{
            filter:
              'drop-shadow(0 0 14px rgb(var(--destaque) / 0.95)) drop-shadow(0 0 28px rgb(var(--deco-indigo) / 0.55))'
          }}
        >
          TH
        </motion.span>

        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            boxShadow:
              '0 0 100px rgb(var(--destaque) / 0.75), inset 0 0 60px rgb(var(--deco-indigo) / 0.45), inset 0 0 0 2px rgb(var(--destaque) / 0.75)'
          }}
        />

        <motion.span
          className="pointer-events-none absolute -inset-4 rounded-full border border-destaque/0 group-hover:border-destaque/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        />
      </motion.div>
    </div>
  );
}

// Indicadores estilo HUD: labels, matrizes de pontos e cantos decorativos.
function IndicadoresHud() {
  return (
    <>
      <motion.span
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 0.8, x: 0 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute right-[4%] bottom-[6%] flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-destaque"
      >
        <span className="h-px w-4 bg-destaque" />→ DATA · CODE · AUTOMATION
      </motion.span>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute left-[6%] top-[12%] grid grid-cols-5 gap-1.5"
        aria-hidden
      >
        {Array.from({ length: 20 }).map((_, indice) => (
          <motion.span
            key={indice}
            animate={{ opacity: [0.15, 0.7, 0.15] }}
            transition={{
              duration: 3 + (indice % 4),
              repeat: Infinity,
              delay: indice * 0.06
            }}
            className="h-[2px] w-[2px] rounded-full bg-destaque"
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.9, duration: 1 }}
        className="absolute right-[4%] top-[10%] grid grid-cols-3 gap-1.5"
        aria-hidden
      >
        {Array.from({ length: 9 }).map((_, indice) => (
          <span
            key={indice}
            className="h-[2px] w-[2px] rounded-full bg-destaque-suave"
          />
        ))}
      </motion.div>

      <CantoHud posicao="top-left" />
      <CantoHud posicao="top-right" />
      <CantoHud posicao="bottom-left" />
      <CantoHud posicao="bottom-right" />
    </>
  );
}

interface CantoHudProps {
  posicao: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

// Cantos decorativos estilo HUD nas extremidades da composição.
function CantoHud({ posicao }: CantoHudProps) {
  const estilos: Record<CantoHudProps['posicao'], string> = {
    'top-left': 'left-[3%] top-[3%] border-l border-t',
    'top-right': 'right-[3%] top-[3%] border-r border-t',
    'bottom-left': 'left-[3%] bottom-[3%] border-l border-b',
    'bottom-right': 'right-[3%] bottom-[3%] border-r border-b'
  };
  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.4 }}
      transition={{ delay: 2, duration: 1 }}
      className={`absolute h-4 w-4 border-destaque/60 ${estilos[posicao]}`}
    />
  );
}