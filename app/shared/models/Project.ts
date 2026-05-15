// Modelo de projeto exibido na seção de projetos.
export interface Project {
  id: number;
  nome: string;
  descricao: string;
  linguagem: string | null;
  estrelas: number;
  forks: number;
  urlRepositorio: string;
  urlDemo: string | null;
  topicos: string[];
  atualizadoEm: string;
}