import { motion } from 'framer-motion';

type VarianteFundo =
  | 'orbital-canto'
  | 'linhas-temporais'
  | 'rede-constelacao'
  | 'eco-do-hero';

interface SectionBackgroundProps {
  variante: VarianteFundo;
  rotuloHud?: string;
}

// Fundo decorativo de seção; suaviza em telas pequenas para não competir com o conteúdo.
export function SectionBackground({
  variante,
  rotuloHud
}: SectionBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 opacity-40 sm:opacity-60 md:opacity-100">
        {variante === 'orbital-canto' && <FundoOrbitalCanto />}
        {variante === 'linhas-temporais' && <FundoLinhasTemporais />}
        {variante === 'rede-constelacao' && <FundoRedeConstelacao />}
        {variante === 'eco-do-hero' && <FundoEcoDoHero />}
      </div>

      {rotuloHud && <RotuloHud texto={rotuloHud} />}
    </div>
  );
}

interface RotuloHudProps {
  texto: string;
}

// Label técnico HUD no canto superior direito.
function RotuloHud({ texto }: RotuloHudProps) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 0.5 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="absolute right-6 top-6 font-mono text-[10px] uppercase tracking-[0.3em] text-destaque md:right-10"
    >
      {texto}
    </motion.span>
  );
}

interface MatrizPontosProps {
  posicao: string;
  colunas?: number;
  linhas?: number;
}

// Grade de pequenos pontos com cintilação alternada.
function MatrizPontos({ posicao, colunas = 6, linhas = 5 }: MatrizPontosProps) {
  const total = colunas * linhas;
  return (
    <div
      className={`absolute grid gap-1.5 opacity-50 ${posicao}`}
      style={{ gridTemplateColumns: `repeat(${colunas}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: total }).map((_, indice) => (
        <motion.span
          key={indice}
          animate={{ opacity: [0.1, 0.6, 0.1] }}
          transition={{
            duration: 3 + (indice % 5),
            repeat: Infinity,
            delay: indice * 0.05
          }}
          className="h-[2px] w-[2px] rounded-full bg-destaque"
        />
      ))}
    </div>
  );
}

interface GlowRadialProps {
  posicao: string;
  cor: 'azul' | 'roxo';
  tamanho?: number;
  opacidade?: number;
}

// Brilho radial difuso para profundidade ambiental.
function GlowRadial({ posicao, cor, tamanho = 480, opacidade = 0.28 }: GlowRadialProps) {
  const varCor = cor === 'azul' ? '--destaque' : '--deco-indigo';
  return (
    <div
      className={`absolute rounded-full ${posicao}`}
      style={{
        width: tamanho,
        height: tamanho,
        background: `radial-gradient(circle, rgb(var(${varCor}) / ${opacidade}) 0%, transparent 65%)`,
        filter: 'blur(70px)'
      }}
    />
  );
}

// Variante: mini-anel orbital no canto + matriz de pontos.
function FundoOrbitalCanto() {
  return (
    <>
      <GlowRadial posicao="-top-32 -right-32" cor="azul" tamanho={560} />
      <GlowRadial posicao="-bottom-40 -left-32" cor="roxo" tamanho={460} opacidade={0.18} />

      <motion.svg
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        viewBox="-200 -200 400 400"
        className="absolute -right-24 top-10 h-[420px] w-[420px] overflow-visible opacity-60"
      >
        <circle
          cx={0}
          cy={0}
          r={150}
          fill="none"
          stroke="rgb(var(--destaque) / 0.4)"
          strokeWidth={1}
          strokeDasharray="3 6"
        />
        <circle
          cx={0}
          cy={0}
          r={100}
          fill="none"
          stroke="rgb(var(--destaque) / 0.5)"
          strokeWidth={1}
        />
        <g style={{ animation: 'girar 60s linear infinite' }}>
          <ellipse
            cx={0}
            cy={0}
            rx={180}
            ry={70}
            fill="none"
            stroke="rgb(var(--destaque-suave) / 0.45)"
            strokeWidth={1}
            transform="rotate(-20)"
          />
          <circle cx={-180} cy={0} r={5} fill="rgb(var(--destaque-suave))" transform="rotate(-20)" />
        </g>
      </motion.svg>

      <MatrizPontos posicao="bottom-12 left-8" colunas={6} linhas={4} />
      <CantosHud />
    </>
  );
}

// Variante: linhas verticais tracejadas evocando passagem do tempo.
function FundoLinhasTemporais() {
  const linhas = [10, 22, 36, 50, 64, 78, 90];

  return (
    <>
      <GlowRadial posicao="-top-32 -left-32" cor="roxo" tamanho={500} opacidade={0.18} />
      <GlowRadial posicao="-bottom-32 -right-40" cor="azul" tamanho={520} />

      {linhas.map((posicaoEsquerda, indice) => (
        <motion.div
          key={indice}
          initial={{ scaleY: 0, opacity: 0 }}
          whileInView={{ scaleY: 1, opacity: 0.5 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.2, delay: indice * 0.08, ease: 'easeOut' }}
          className="absolute top-0 h-full w-px origin-top"
          style={{
            left: `${posicaoEsquerda}%`,
            background:
              'linear-gradient(to bottom, transparent 0%, rgb(var(--destaque) / 0.22) 50%, transparent 100%)'
          }}
        />
      ))}

      <div className="absolute right-[8%] top-[20%] flex flex-col gap-3 opacity-50">
        {Array.from({ length: 6 }).map((_, indice) => (
          <motion.span
            key={indice}
            animate={{ opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, delay: indice * 0.4 }}
            className="h-px w-8 bg-destaque"
          />
        ))}
      </div>

      <motion.span
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 0.7, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="absolute left-[14%] top-[50%] h-2 w-2 rounded-full bg-destaque"
        style={{ boxShadow: '0 0 14px rgb(var(--destaque) / 0.95), 0 0 28px rgb(var(--destaque) / 0.55)' }}
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 0.6, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute right-[18%] top-[28%] h-2 w-2 rounded-full bg-indigo-400"
        style={{ boxShadow: '0 0 14px rgb(var(--deco-indigo-claro) / 0.95), 0 0 28px rgb(var(--deco-indigo-claro) / 0.55)' }}
      />
      <motion.span
        initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 0.6, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute left-[50%] bottom-[18%] h-1.5 w-1.5 rounded-full bg-destaque-suave"
        style={{ boxShadow: '0 0 12px rgb(var(--destaque-suave) / 0.95)' }}
      />

      <CantosHud />
    </>
  );
}

// Variante: rede de nós conectados (constelação) + hexágono rotativo.
function FundoRedeConstelacao() {
  const nos = [
    { x: 80, y: 60 },
    { x: 220, y: 40 },
    { x: 340, y: 110 },
    { x: 170, y: 160 },
    { x: 280, y: 230 },
    { x: 60, y: 220 },
    { x: 380, y: 280 },
    { x: 160, y: 300 }
  ];

  const conexoes: [number, number][] = [
    [0, 1], [0, 3], [1, 2], [1, 3], [2, 4],
    [3, 4], [3, 5], [4, 6], [4, 7], [5, 7]
  ];

  return (
    <>
      <GlowRadial posicao="-top-32 -right-32" cor="roxo" tamanho={560} />
      <GlowRadial posicao="-bottom-40 -left-40" cor="azul" tamanho={460} opacidade={0.15} />

      <motion.svg
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.7 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.2 }}
        viewBox="0 0 440 360"
        className="absolute right-0 top-10 h-[380px] w-[450px] overflow-visible"
      >
        <defs>
          <radialGradient id="haloRede" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(var(--destaque-suave) / 0.95)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {conexoes.map(([de, para], indice) => (
          <motion.line
            key={indice}
            x1={nos[de].x}
            y1={nos[de].y}
            x2={nos[para].x}
            y2={nos[para].y}
            stroke="rgb(var(--destaque) / 0.4)"
            strokeWidth={1}
            strokeDasharray="3 4"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: indice * 0.08 }}
          />
        ))}

        {nos.map((no, indice) => (
          <g key={indice}>
            <motion.circle
              cx={no.x}
              cy={no.y}
              r={14}
              fill="url(#haloRede)"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, delay: indice * 0.2 }}
            />
            <circle
              cx={no.x}
              cy={no.y}
              r={indice % 3 === 0 ? 4 : 3}
              fill={indice % 3 === 0 ? 'rgb(var(--deco-indigo-claro))' : 'rgb(var(--destaque-suave))'}
            />
          </g>
        ))}
      </motion.svg>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute bottom-[12%] left-[8%] h-16 w-16 opacity-40"
      >
        <svg viewBox="-20 -20 40 40" className="h-full w-full">
          <polygon
            points="0,-18 15.6,-9 15.6,9 0,18 -15.6,9 -15.6,-9"
            fill="none"
            stroke="rgb(var(--destaque) / 0.75)"
            strokeWidth={1}
          />
        </svg>
      </motion.div>

      <MatrizPontos posicao="bottom-12 left-1/3" colunas={5} linhas={3} />
      <CantosHud />
    </>
  );
}

// Variante: composição orbital grande no canto, ecoando o hero.
function FundoEcoDoHero() {
  return (
    <>
      <GlowRadial posicao="top-1/3 left-1/3" cor="azul" tamanho={420} opacidade={0.18} />
      <GlowRadial posicao="-bottom-32 -right-32" cor="roxo" tamanho={520} />

      <motion.svg
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
        viewBox="-220 -220 440 440"
        className="absolute -bottom-20 -right-20 h-[460px] w-[460px] overflow-visible opacity-65"
      >
        <defs>
          <radialGradient id="haloEco" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgb(var(--destaque-suave))" />
            <stop offset="40%" stopColor="rgb(var(--destaque) / 0.65)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <circle
          cx={0}
          cy={0}
          r={170}
          fill="none"
          stroke="rgb(var(--destaque) / 0.4)"
          strokeWidth={1}
          strokeDasharray="3 6"
        />
        <circle
          cx={0}
          cy={0}
          r={110}
          fill="none"
          stroke="rgb(var(--destaque) / 0.55)"
          strokeWidth={1}
        />

        <g style={{ animation: 'girar 75s linear infinite' }}>
          <ellipse
            cx={0}
            cy={0}
            rx={200}
            ry={75}
            fill="none"
            stroke="rgb(var(--destaque-suave) / 0.55)"
            strokeWidth={1.2}
            transform="rotate(-22)"
          />
          <g transform="rotate(-22)">
            <circle cx={-200} cy={0} r={25} fill="url(#haloEco)" />
            <circle cx={-200} cy={0} r={5} fill="rgb(var(--texto))" />
            <circle cx={200} cy={0} r={4} fill="rgb(var(--destaque-suave))" />
          </g>
        </g>

        <g style={{ animation: 'girar 95s linear infinite reverse' }}>
          <ellipse
            cx={0}
            cy={0}
            rx={200}
            ry={75}
            fill="none"
            stroke="rgb(var(--deco-indigo-claro) / 0.45)"
            strokeWidth={1}
            transform="rotate(22)"
          />
        </g>
      </motion.svg>

      <MatrizPontos posicao="top-10 left-8" colunas={6} linhas={4} />

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.5, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute left-[24%] top-[28%] h-2.5 w-2.5"
        style={{
          clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
          background: 'rgb(var(--destaque-suave) / 0.9)',
          filter: 'drop-shadow(0 0 10px rgb(var(--destaque-suave) / 0.85))'
        }}
      />

      <CantosHud />
    </>
  );
}

// Indicadores de canto estilo HUD nas quatro extremidades.
function CantosHud() {
  return (
    <>
      <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-destaque/40" />
      <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-destaque/40" />
      <span className="absolute left-3 bottom-3 h-3 w-3 border-l border-b border-destaque/40" />
      <span className="absolute right-3 bottom-3 h-3 w-3 border-r border-b border-destaque/40" />
    </>
  );
}