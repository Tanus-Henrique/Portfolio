import { Variants } from 'framer-motion';

// Fade-in com leve deslocamento vertical.
export const fadeInSubindo: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

// Orquestra a entrada escalonada dos filhos.
export const containerEscalonado: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 }
  }
};