import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/shared/hooks/useTheme';

// Alterna entre tema claro e escuro com transição animada.
export function ThemeToggle() {
  const { tema, alternarTema } = useTheme();
  const ehEscuro = tema === 'escuro';

  return (
    <button
      onClick={alternarTema}
      aria-label={ehEscuro ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-borda text-texto-suave transition-colors hover:border-destaque hover:text-destaque"
    >
      <AnimatePresence mode="wait" initial={false}>
        {ehEscuro ? (
          <motion.span
            key="sol"
            initial={{ rotate: -90, opacity: 0, y: 8 }}
            animate={{ rotate: 0, opacity: 1, y: 0 }}
            exit={{ rotate: 90, opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute"
          >
            <Sun size={16} />
          </motion.span>
        ) : (
          <motion.span
            key="lua"
            initial={{ rotate: 90, opacity: 0, y: 8 }}
            animate={{ rotate: 0, opacity: 1, y: 0 }}
            exit={{ rotate: -90, opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="absolute"
          >
            <Moon size={16} />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}