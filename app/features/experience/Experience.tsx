import { motion } from 'framer-motion';
import { EXPERIENCIAS } from '@/shared/utils/constants';
import { fadeInSubindo, containerEscalonado } from '@/shared/utils/animations';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { SectionBackground } from '@/shared/components/SectionBackground';
import { ExperienceCard } from '@/features/experience/components/ExperienceCard';

// Seção de experiência com timeline vertical e cards de cada marco.
export function Experience() {
  return (
    <section id="experiencia" className="relative py-32">
      <SectionBackground variante="linhas-temporais" rotuloHud="[ TIMELINE.SYS ]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-12 gap-10 md:gap-12">
          <div className="col-span-12 md:col-span-5">
            <SectionHeader
              numero="03"
              tag="EXPERIÊNCIA"
              titulo={
                <>
                  Trajetória
                  <br />
                  de <span className="texto-gradiente">impacto.</span>
                </>
              }
              descricao="Uma jornada contínua de aprendizado e entrega de valor com dados e código."
            />
          </div>

          <div className="relative col-span-12 md:col-span-7">
            <motion.span
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="absolute left-3 top-2 hidden h-[calc(100%-1rem)] w-px origin-top md:block"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(96,165,250,0.6) 0%, rgba(129,140,248,0.4) 50%, transparent 100%)'
              }}
            />

            <motion.ol
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={containerEscalonado}
              className="space-y-8 md:pl-16"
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
    <span className="absolute -left-[58px] top-9 hidden h-5 w-5 items-center justify-center md:flex">
      {atual && (
        <span className="absolute inline-flex h-full w-full animate-pulso-suave rounded-full bg-destaque" />
      )}
      <span
        className="relative inline-flex h-3.5 w-3.5 rounded-full bg-destaque ring-4 ring-fundo"
        style={{
          boxShadow:
            '0 0 14px rgba(96,165,250,0.9), 0 0 28px rgba(96,165,250,0.4)'
        }}
      />
    </span>
  );
}