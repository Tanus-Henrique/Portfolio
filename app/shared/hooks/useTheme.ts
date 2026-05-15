import { useEffect, useState } from 'react';

type Tema = 'claro' | 'escuro';

const CHAVE_ARMAZENAMENTO = 'portifolio-tema';

// Gerencia o tema (claro/escuro) com persistência em localStorage.
export function useTheme() {
  const [tema, setTema] = useState<Tema>(() => obterTemaInicial());

  useEffect(() => {
    aplicarTema(tema);
  }, [tema]);

  function alternarTema() {
    const proximo: Tema = tema === 'escuro' ? 'claro' : 'escuro';
    localStorage.setItem(CHAVE_ARMAZENAMENTO, proximo);
    setTema(proximo);
  }

  return { tema, alternarTema };
}

function obterTemaInicial(): Tema {
  if (typeof window === 'undefined') return 'escuro';
  const armazenado = localStorage.getItem(CHAVE_ARMAZENAMENTO) as Tema | null;
  if (armazenado) return armazenado;
  return 'escuro';
}

function aplicarTema(tema: Tema) {
  const elemento = document.documentElement;
  if (tema === 'escuro') {
    elemento.classList.add('dark');
  } else {
    elemento.classList.remove('dark');
  }
}