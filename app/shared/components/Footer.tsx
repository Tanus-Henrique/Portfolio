import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { LINKS_SOCIAIS, INFO_PESSOAL } from '@/shared/utils/constants';

// Rodapé com identidade visual, copyright, tagline e canais sociais.
export function Footer() {
  const anoAtual = new Date().getFullYear();

  function rolarParaTopo() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="relative border-t border-borda bg-fundo pb-10 pt-14 md:py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-3 sm:px-6 md:flex-row md:px-10">
        <div className="flex flex-col items-center gap-2 min-[400px]:flex-row min-[400px]:gap-4">
          <span className="font-mono text-base font-bold text-texto">
            <span className="text-destaque">&lt;</span>TH
            <span className="text-destaque">/&gt;</span>
          </span>
          <span className="break-words text-center text-sm text-muted">
            © {anoAtual} {INFO_PESSOAL.nomeCompleto}
          </span>
        </div>

        <p className="break-words text-center text-sm text-texto-suave">
          Tecnologia com <span className="text-destaque">propósito</span>.
          Resultados que ficam.
        </p>

        <div className="flex items-center gap-3">
          <LinkSocial href={LINKS_SOCIAIS.github} rotulo="GitHub">
            <Github size={16} />
          </LinkSocial>
          <LinkSocial href={LINKS_SOCIAIS.linkedin} rotulo="LinkedIn">
            <Linkedin size={16} />
          </LinkSocial>
          <LinkSocial href={`mailto:${LINKS_SOCIAIS.email}`} rotulo="Email">
            <Mail size={16} />
          </LinkSocial>
        </div>
      </div>

      <button
        onClick={rolarParaTopo}
        aria-label="Voltar ao topo"
        className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full gradiente-destaque text-white shadow-lg shadow-blue-500/30 transition-all hover:-translate-x-1/2 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/40 md:left-auto md:right-10 md:translate-x-0 md:hover:translate-x-0"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}

interface LinkSocialProps {
  href: string;
  rotulo: string;
  children: React.ReactNode;
}

function LinkSocial({ href, rotulo, children }: LinkSocialProps) {
  const ehExterno = href.startsWith('http');
  return (
    <a
      href={href}
      target={ehExterno ? '_blank' : undefined}
      rel={ehExterno ? 'noopener noreferrer' : undefined}
      aria-label={rotulo}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-borda text-texto-suave transition-colors hover:border-destaque hover:text-destaque"
    >
      {children}
    </a>
  );
}