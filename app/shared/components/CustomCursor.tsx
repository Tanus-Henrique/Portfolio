import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Cursor discreto: ponto pequeno + halo suave que cresce em elementos clicáveis.
export function CustomCursor() {
  const [posicao, setPosicao] = useState({ x: 0, y: 0 });
  const [interagindo, setInteragindo] = useState(false);

  useEffect(() => {
    function aoMover(evento: MouseEvent) {
      setPosicao({ x: evento.clientX, y: evento.clientY });
      const alvo = evento.target as HTMLElement;
      const ehInterativo = !!alvo.closest(
        'a, button, input, textarea, [data-interativo]'
      );
      setInteragindo(ehInterativo);
    }

    window.addEventListener('mousemove', aoMover);
    return () => window.removeEventListener('mousemove', aoMover);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        animate={{ x: posicao.x - 2, y: posicao.y - 2 }}
        transition={{ type: 'tween', duration: 0 }}
      >
        <div
          className="h-1 w-1 rounded-full bg-destaque"
          style={{
            opacity: interagindo ? 0.9 : 0.6,
            transition: 'opacity 0.3s ease'
          }}
        />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
        animate={{
          x: posicao.x - (interagindo ? 24 : 14),
          y: posicao.y - (interagindo ? 24 : 14),
          opacity: interagindo ? 0.5 : 0.18
        }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 28,
          mass: 0.6,
          opacity: { duration: 0.3 }
        }}
      >
        <div
          className={`rounded-full border border-destaque transition-all duration-300 ${
            interagindo ? 'h-12 w-12' : 'h-7 w-7'
          }`}
        />
      </motion.div>
    </>
  );
}