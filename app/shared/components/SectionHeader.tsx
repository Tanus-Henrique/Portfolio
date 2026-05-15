import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface AcaoLink {
  texto: string;
  href?: string;
  aoClicar?: () => void;
}

interface SectionHeaderProps {
  numero: string;
  tag: string;
  titulo: ReactNode;
  descricao?: string;
  link?: AcaoLink;
}

// Cabeçalho lateral de seção: 'NN — TAG' + heading + descrição + link opcional.
export function SectionHeader({
  numero,
  tag,
  titulo,
  descricao,
  link
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="w-full min-w-0 max-w-md"
    >
      <div className="mb-6 flex items-center gap-3">
        <span className="font-mono text-sm text-muted">{numero}</span>
        <span className="text-muted">—</span>
        <span className="marca-secao">{tag}</span>
      </div>
      <h2 className="titulo-heading break-words text-texto">{titulo}</h2>
      {descricao && (
        <p className="mt-6 break-words text-base leading-relaxed text-texto-suave md:text-lg">
          {descricao}
        </p>
      )}
      {link &&
        (link.href ? (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm text-texto underline underline-offset-4 transition-colors hover:text-destaque"
          >
            {link.texto} <ArrowRight size={14} />
          </a>
        ) : (
          <button
            onClick={link.aoClicar}
            className="mt-8 inline-flex items-center gap-2 text-sm text-texto underline underline-offset-4 transition-colors hover:text-destaque"
          >
            {link.texto} <ArrowRight size={14} />
          </button>
        ))}
    </motion.div>
  );
}