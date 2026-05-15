import { motion } from 'framer-motion';
import { EXPERIENCIAS } from '@/shared/utils/constants';
import { fadeInSubindo, containerEscalonado } from '@/shared/utils/animations';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { SectionBackground } from '@/shared/components/SectionBackground';
import { ExperienceCard } from '@/features/experience/components/ExperienceCard';

// Seção de experiência com timeline vertical e cards de cada marco.
export function Experience() {
  return (
    <section id="experiencia" className="relative overflow-clip py-16 sm:py-20 md:py-32">
      <SectionBackground variante="linhas-temporais" rotuloHud="[ TIMELINE.SYS ]" />

      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 md:px-10">
        <div className="grid grid-cols-12 gap-x-0 gap-y-10 md:gap-12">
          <div className="col-span-12 min-w-0 md:col-span-5">
            <SectionHeader
              numero="03"
              tag="EXPERIÊNCIA"
              titulo={
                <>
                  Trajetória
                  <br className="hidden sm:inline" />{' '}
                  de <span className="texto-gradiente">impacto.</span>
                </>
              }
              descricao="Uma jornada contínua de aprendizado e entrega de valor com dados e código."
            />
          </div>

          <div className="relative col-span-12 min-w-0 md:col-span-7">
            <motion.span
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute left-1.5 top-2 h-[calc(100%-1rem)] w-px origin-top sm:left-2 md:left-3"
              style={{
                background:
                  'linear-gradient(to bottom, rgb(var(--destaque) / 0.65) 0%, rgb(var(--deco-indigo) / 0.45) 50%, transparent 100%)'
              }}
            />

            <motion.ol
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={containerEscalonado}
              className="space-y-8 pl-7 sm:pl-10 md:pl-16"
            >
              {EXPERIENCIAS.map((exp) => (
                <motion.li key={exp.id} variants={fadeInSubindo} className="relative">
                  <MarcoTimeline atual={exp.atual} />
                  <ExperienceCard exp={exp} />
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </section>
  );
}

interface MarcoTimelineProps {
  atual?: boolean;
}

// Bolinha de marco da timeline; pulsa quando é a experiência atual.
function MarcoTimeline({ atual }: MarcoTimelineProps) {
  return (
    <span className="absolute -left-[26px] top-7 flex h-4 w-4 items-center justify-center sm:-left-[36px] sm:top-8 md:-left-[58px] md:top-9 md:h-5 md:w-5">
      {atual && (
        <span className="absolute inline-flex h-full w-full animate-pulso-suave rounded-full bg-destaque" />
      )}
      <span
        className="relative inline-flex h-2.5 w-2.5 rounded-full bg-destaque ring-2 ring-fundo sm:h-3 sm:w-3 sm:ring-[3px] md:h-3.5 md:w-3.5 md:ring-4"
        style={{
          boxShadow:
            '0 0 14px rgb(var(--destaque) / 0.95), 0 0 28px rgb(var(--destaque) / 0.45)'
        }}
      />
    </span>
  );
}