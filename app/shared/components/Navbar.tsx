import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SECOES_NAV } from '@/shared/utils/constants';
import { ThemeToggle } from '@/shared/components/ThemeToggle';

// Barra de navegação fixa com indicador de seção ativa e toggle de tema.
export function Navbar() {
  const [rolagem, setRolagem] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const [secaoAtiva, setSecaoAtiva] = useState('inicio');

  useEffect(() => {
    function aoRolar() {
      setRolagem(window.scrollY > 50);
      const visivel = SECOES_NAV.map((secao) =>
        document.getElementById(secao.id)
      ).find((elemento) => {
        if (!elemento) return false;
        const retangulo = elemento.getBoundingClientRect();
        return retangulo.top <= 140 && retangulo.bottom >= 140;
      });
      if (visivel) setSecaoAtiva(visivel.id);
    }

    window.addEventListener('scroll', aoRolar);
    aoRolar();
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  function rolarParaTopo() {
    setMenuAberto(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navegarPara(evento: React.MouseEvent, id: string) {
    evento.preventDefault();
    setMenuAberto(false);
    requestAnimationFrame(() => {
      const elemento = document.getElementById(id);
      if (!elemento) return;
      const deslocamento = 80;
      const destino = Math.max(
        0,
        elemento.getBoundingClientRect().top + window.scrollY - deslocamento
      );
      window.scrollTo({ top: destino, behavior: 'smooth' });
      window.history.replaceState(null, '', `#${id}`);
    });
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        rolagem
          ? 'border-b border-borda/40 bg-fundo/75 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-4 sm:px-6 sm:py-5 md:px-10">
        <button
          onClick={rolarParaTopo}
          className="font-mono text-lg font-bold text-texto transition-colors hover:text-destaque"
        >
          <span className="text-destaque">&lt;</span>
          TH
          <span className="text-destaque">/&gt;</span>
        </button>

        <ul className="hidden gap-10 md:flex">
          {SECOES_NAV.slice(1).map((secao) => (
            <li key={secao.id}>
              <a
                href={`#${secao.id}`}
                onClick={(evento) => navegarPara(evento, secao.id)}
                className={`relative text-sm uppercase tracking-wider transition-colors ${
                  secaoAtiva === secao.id
                    ? 'text-destaque'
                    : 'text-texto-suave hover:text-texto'
                }`}
              >
                {secao.rotulo}
                {secaoAtiva === secao.id && (
                  <motion.span
                    layoutId="indicador-nav"
                    className="absolute -bottom-1.5 left-0 right-0 h-px bg-destaque"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => setMenuAberto(!menuAberto)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-borda text-texto md:hidden"
            aria-label="Abrir menu"
          >
            {menuAberto ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuAberto && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-borda/40 bg-fundo/95 backdrop-blur-xl md:hidden"
          >
            {SECOES_NAV.slice(1).map((secao) => (
              <li key={secao.id}>
                <a
                  href={`#${secao.id}`}
                  onClick={(evento) => navegarPara(evento, secao.id)}
                  className="flex w-full items-center gap-4 px-6 py-4 text-left text-texto-suave transition-colors hover:bg-superficie hover:text-destaque"
                >
                  <span className="numero-secao">{secao.numero}</span>
                  <span>{secao.rotulo}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}