import { Bot, Code2, LucideIcon } from 'lucide-react';
import { Experience } from '@/shared/models/Experience';

interface ExperienceCardProps {
  exp: Experience;
}

// Card de uma experiência: cargo, empresa, descrição e stack.
export function ExperienceCard({ exp }: ExperienceCardProps) {
  const Icone = obterIconePorExperiencia(exp.id);
  const sigla = obterSiglaEmpresa(exp.empresa);
  const inicioPeriodo = exp.periodo.split('—')[0].trim();
  const fimPeriodo = exp.atual
    ? 'Atual'
    : exp.periodo.split('—')[1]?.trim() ?? '';

  return (
    <article
      className="relative w-full min-w-0 overflow-hidden rounded-2xl border border-borda bg-superficie/70 p-3 backdrop-blur-sm transition-colors hover:border-destaque/50 sm:p-6 md:p-7"
      style={{
        backgroundImage:
          'linear-gradient(135deg, rgb(var(--destaque) / 0.06) 0%, transparent 50%)'
      }}
    >
      <header className="flex items-start justify-between gap-2 sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-2 sm:gap-4">
          {exp.logo ? (
            <LogoEmpresa src={exp.logo} alt={exp.empresa} />
          ) : (
            <BadgeEmpresa sigla={sigla} />
          )}

          <div className="min-w-0 flex-1">
            <h3 className="break-words text-base font-semibold leading-snug text-texto sm:text-lg md:text-xl">
              {exp.cargo}
            </h3>
            <p className="mt-0.5 break-words text-sm text-destaque">
              {exp.empresa}
            </p>
            <p className="mt-2 break-words font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px] sm:tracking-[0.2em]">
              {inicioPeriodo} {exp.atual ? '·' : '—'} {fimPeriodo}
            </p>
          </div>
        </div>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-destaque/10 text-destaque sm:h-10 sm:w-10">
          <Icone size={18} strokeWidth={1.8} />
        </div>
      </header>

      <p className="mt-5 break-words text-sm leading-relaxed text-texto-suave">
        {exp.descricao}
      </p>

      <div className="mt-5 flex min-w-0 flex-wrap gap-1.5 border-t border-borda/60 pt-4">
        {exp.tecnologias.map((tecnologia) => (
          <span
            key={tecnologia}
            className="max-w-full break-words rounded-md border border-borda bg-elevada/60 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-texto-suave sm:px-2.5"
          >
            {tecnologia}
          </span>
        ))}
      </div>
    </article>
  );
}

interface LogoEmpresaProps {
  src: string;
  alt: string;
}

// Badge quadrado exibindo a logo oficial da empresa.
function LogoEmpresa({ src, alt }: LogoEmpresaProps) {
  return (
    <div
      className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:h-12 sm:w-12"
      style={{
        border: '1px solid rgb(var(--destaque) / 0.35)',
        boxShadow: 'inset 0 0 12px rgb(var(--destaque) / 0.18)'
      }}
    >
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
}

interface BadgeEmpresaProps {
  sigla: string;
}

// Badge quadrado com a sigla da empresa em gradient azul-indigo.
function BadgeEmpresa({ sigla }: BadgeEmpresaProps) {
  return (
    <div
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold tracking-tight texto-gradiente sm:h-12 sm:w-12"
      style={{
        background:
          'linear-gradient(135deg, rgb(var(--destaque) / 0.18) 0%, rgb(var(--deco-indigo) / 0.12) 100%)',
        border: '1px solid rgb(var(--destaque) / 0.35)',
        boxShadow: 'inset 0 0 12px rgb(var(--destaque) / 0.18)'
      }}
    >
      {sigla}
    </div>
  );
}

// Mapeia o id da experiência para um ícone temático.
function obterIconePorExperiencia(id: string): LucideIcon {
  if (id === 'qc-estagio') return Bot;
  return Code2;
}

// Retorna a sigla (até 2 letras) a partir do nome da empresa.
function obterSiglaEmpresa(empresa: string): string {
  const palavras = empresa.split(' ').filter(Boolean);
  if (palavras.length === 1) return palavras[0].slice(0, 2).toUpperCase();
  return (palavras[0][0] + palavras[1][0]).toUpperCase();
}