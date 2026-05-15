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
      className="relative overflow-hidden rounded-2xl border border-borda bg-superficie/70 p-6 backdrop-blur-sm transition-colors hover:border-destaque/50 md:p-7"
      style={{
        backgroundImage:
          'linear-gradient(135deg, rgba(96,165,250,0.04) 0%, transparent 50%)'
      }}
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          {exp.logo ? (
            <LogoEmpresa src={exp.logo} alt={exp.empresa} />
          ) : (
            <BadgeEmpresa sigla={sigla} />
          )}

          <div>
            <h3 className="text-lg font-semibold text-texto md:text-xl">
              {exp.cargo}
            </h3>
            <p className="mt-0.5 text-sm text-destaque">{exp.empresa}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {inicioPeriodo} {exp.atual ? '·' : '—'} {fimPeriodo}
            </p>
          </div>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-destaque/10 text-destaque">
          <Icone size={18} strokeWidth={1.8} />
        </div>
      </header>

      <p className="mt-5 text-sm leading-relaxed text-texto-suave">
        {exp.descricao}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-borda/60 pt-4">
        {exp.tecnologias.map((tecnologia) => (
          <span
            key={tecnologia}
            className="rounded-md border border-borda bg-elevada/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-texto-suave"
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
      className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl"
      style={{
        border: '1px solid rgba(96,165,250,0.3)',
        boxShadow: 'inset 0 0 12px rgba(96,165,250,0.15)'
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
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold tracking-tight texto-gradiente"
      style={{
        background:
          'linear-gradient(135deg, rgba(96,165,250,0.15) 0%, rgba(129,140,248,0.10) 100%)',
        border: '1px solid rgba(96,165,250,0.3)',
        boxShadow: 'inset 0 0 12px rgba(96,165,250,0.15)'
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