import { useEffect, useState } from 'react';

interface OpcoesTipping {
  textos: string[];
  velocidadeDigitar?: number;
  velocidadeApagar?: number;
  pausaEntreTextos?: number;
}

// Efeito de máquina de escrever alternando entre uma lista de textos.
export function useTypingEffect({
  textos,
  velocidadeDigitar = 90,
  velocidadeApagar = 50,
  pausaEntreTextos = 1800
}: OpcoesTipping): string {
  const [indiceTexto, setIndiceTexto] = useState(0);
  const [textoAtual, setTextoAtual] = useState('');
  const [apagando, setApagando] = useState(false);

  useEffect(() => {
    const textoAlvo = textos[indiceTexto] ?? '';

    if (!apagando && textoAtual === textoAlvo) {
      const id = setTimeout(() => setApagando(true), pausaEntreTextos);
      return () => clearTimeout(id);
    }

    if (apagando && textoAtual === '') {
      setApagando(false);
      setIndiceTexto((anterior) => (anterior + 1) % textos.length);
      return;
    }

    const id = setTimeout(
      () => {
        setTextoAtual((anterior) =>
          apagando
            ? anterior.slice(0, -1)
            : textoAlvo.slice(0, anterior.length + 1)
        );
      },
      apagando ? velocidadeApagar : velocidadeDigitar
    );

    return () => clearTimeout(id);
  }, [
    textoAtual,
    apagando,
    indiceTexto,
    textos,
    velocidadeDigitar,
    velocidadeApagar,
    pausaEntreTextos
  ]);

  return textoAtual;
}