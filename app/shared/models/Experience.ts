// Modelo de experiência profissional exibida na timeline.
export interface Experience {
  id: string;
  cargo: string;
  empresa: string;
  periodo: string;
  descricao: string;
  tecnologias: string[];
  atual: boolean;
  conquistas?: string[];
  logo?: string;
}