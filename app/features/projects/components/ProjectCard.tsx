import { motion } from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  Database,
  Code2,
  FileCode,
  Box,
  Terminal,
  LucideIcon
} from 'lucide-react';
import { Project } from '@/shared/models/Project';

interface ProjectCardProps {
  projeto: Project;
  indice?: number;
}

interface TemaIcone {
  fundo: string;
  texto: string;
  ponto: string;
}

const TEMAS_ICONE: TemaIcone[] = [
  { fundo: 'bg-amber-500/15', texto: 'text-amber-400', ponto: 'bg-amber-400' },
  { fundo: 'bg-blue-500/15', texto: 'text-blue-400', ponto: 'bg-blue-400' },
  { fundo: 'bg-indigo-500/15', texto: 'text-indigo-400', ponto: 'bg-indigo-400' },
  { fundo: 'bg-emerald-500/15', texto: 'text-emerald-400', ponto: 'bg-emerald-400' },
  { fundo: 'bg-pink-500/15', texto: 'text-pink-400', ponto: 'bg-pink-400' },
  { fundo: 'bg-cyan-500/15', texto: 'text-cyan-400', ponto: 'bg-cyan-400' }
];

// Card de projeto com ícone temático variável por índice.
export function ProjectCard({ projeto, indice = 0 }: ProjectCardProps) {
  const Icone = obterIconePorLinguagem(projeto.linguagem);
  const tema = TEMAS_ICONE[indice % TEMAS_ICONE.length];

  return (
    <motion.a
      href={projeto.urlRepositorio}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-borda bg-superficie/60 p-3 backdrop-blur-sm transition-colors hover:border-destaque/60 sm:p-5"
    >
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        aria-hidden
      />

      <span
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(400px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--destaque) / 0.15), transparent 40%)'
        }}
        aria-hidden
      />

      <div className="relative mb-5 flex items-start justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${tema.fundo} ${tema.texto} transition-all duration-300 group-hover:scale-110`}
        >
          <Icone size={20} strokeWidth={1.8} />
        </div>
        <ArrowUpRight
          size={18}
          className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-destaque"
        />
      </div>

      <h3 className="relative mb-2 truncate text-base font-semibold text-texto">
        {projeto.nome}
      </h3>

      <p className="relative mb-5 line-clamp-3 flex-1 text-xs leading-relaxed text-texto-suave">
        {projeto.descricao}
      </p>

      {projeto.linguagem && (
        <div className="relative flex items-center gap-2 border-t border-borda/60 pt-3">
          <span className={`h-2 w-2 rounded-full ${tema.ponto}`} />
          <span className="text-xs text-texto-suave">{projeto.linguagem}</span>
        </div>
      )}
    </motion.a>
  );
}

// Mapeia a linguagem do projeto para um ícone Lucide temático.
function obterIconePorLinguagem(linguagem: string | null): LucideIcon {
  if (!linguagem) return Github;
  const normalizada = linguagem.toLowerCase();
  if (normalizada === 'python' || normalizada === 'jupyter notebook') return Database;
  if (['javascript', 'typescript'].includes(normalizada)) return Code2;
  if (['html', 'css'].includes(normalizada)) return FileCode;
  if (['shell', 'powershell', 'batchfile'].includes(normalizada)) return Terminal;
  return Box;
}