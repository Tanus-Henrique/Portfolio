import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Send, MapPin, LucideIcon } from 'lucide-react';
import { LINKS_SOCIAIS, INFO_PESSOAL } from '@/shared/utils/constants';
import { fadeInSubindo, containerEscalonado } from '@/shared/utils/animations';
import { SectionHeader } from '@/shared/components/SectionHeader';
import { SectionBackground } from '@/shared/components/SectionBackground';

// Seção de contato com canais à esquerda e formulário à direita.
export function Contact() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');

  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const assuntoFinal = encodeURIComponent(
      assunto || `Contato do Portfólio - ${nome}`
    );
    const corpo = encodeURIComponent(`${mensagem}\n\n— ${nome} (${email})`);
    window.location.href = `mailto:${LINKS_SOCIAIS.email}?subject=${assuntoFinal}&body=${corpo}`;
  }

  return (
    <section id="contato" className="relative overflow-clip py-16 sm:py-20 md:py-32">
      <SectionBackground variante="eco-do-hero" rotuloHud="// CONTACT.INIT" />

      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 md:px-10">
        <div className="grid grid-cols-12 gap-x-0 gap-y-10 md:gap-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={containerEscalonado}
            className="col-span-12 min-w-0 md:col-span-5"
          >
            <SectionHeader
              numero="05"
              tag="CONTATO"
              titulo={
                <>
                  Vamos construir
                  <br className="hidden sm:inline" />{' '}
                  algo <span className="texto-gradiente">incrível</span> juntos.
                </>
              }
              descricao="Tem um projeto em mente ou quer trocar ideias? Me envie uma mensagem."
            />

            <motion.div variants={fadeInSubindo} className="mt-10 space-y-3">
              <CanalContato
                icone={Mail}
                rotulo="Email"
                valor={LINKS_SOCIAIS.email}
                href={`mailto:${LINKS_SOCIAIS.email}`}
              />
              <CanalContato
                icone={Linkedin}
                rotulo="LinkedIn"
                valor="/in/tanus-henrique"
                href={LINKS_SOCIAIS.linkedin}
                externo
              />
              <CanalContato
                icone={Github}
                rotulo="GitHub"
                valor="/Tanus-Henrique"
                href={LINKS_SOCIAIS.github}
                externo
              />
              <CanalContato
                icone={MapPin}
                rotulo="Localização"
                valor={INFO_PESSOAL.localizacao}
              />

              <div className="!mt-6 inline-flex items-center gap-3 rounded-full border border-destaque/40 bg-destaque/5 px-4 py-2 text-sm text-destaque">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulso-suave rounded-full bg-destaque" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-destaque" />
                </span>
                Disponível para novos projetos
              </div>
            </motion.div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            onSubmit={aoEnviar}
            className="col-span-12 space-y-4 rounded-2xl border border-borda bg-superficie/60 p-3 backdrop-blur-sm sm:p-6 md:col-span-7 md:p-8"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <CampoTexto
                id="nome"
                placeholder="Nome"
                valor={nome}
                aoMudar={setNome}
                obrigatorio
              />
              <CampoTexto
                id="email"
                placeholder="Email"
                tipo="email"
                valor={email}
                aoMudar={setEmail}
                obrigatorio
              />
            </div>

            <CampoTexto
              id="assunto"
              placeholder="Assunto"
              valor={assunto}
              aoMudar={setAssunto}
            />

            <textarea
              id="mensagem"
              placeholder="Mensagem"
              required
              rows={6}
              value={mensagem}
              onChange={(evento) => setMensagem(evento.target.value)}
              className="w-full resize-none rounded-xl border border-borda bg-fundo/40 px-3 py-3 text-base text-texto placeholder:text-muted outline-none transition-colors focus:border-destaque sm:px-4"
            />

            <button
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl gradiente-destaque px-4 py-3.5 font-medium text-white shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/40 sm:px-6 sm:py-4"
            >
              Enviar Mensagem
              <Send
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

interface CanalContatoProps {
  icone: LucideIcon;
  rotulo: string;
  valor: string;
  href?: string;
  externo?: boolean;
}

// Linha de contato: ícone + rótulo + valor, opcionalmente clicável.
function CanalContato({
  icone: Icone,
  rotulo,
  valor,
  href,
  externo
}: CanalContatoProps) {
  const conteudo = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-borda transition-colors group-hover:border-destaque group-hover:bg-destaque/10">
        <Icone size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] uppercase tracking-wider text-muted">{rotulo}</p>
        <p className="break-all text-sm text-texto transition-colors group-hover:text-destaque">
          {valor}
        </p>
      </div>
    </>
  );

  if (!href) {
    return (
      <div className="flex items-start gap-3 text-texto-suave">{conteudo}</div>
    );
  }

  return (
    <a
      href={href}
      target={externo ? '_blank' : undefined}
      rel={externo ? 'noopener noreferrer' : undefined}
      className="group flex items-start gap-3 text-texto-suave transition-colors hover:text-destaque"
    >
      {conteudo}
    </a>
  );
}

interface CampoTextoProps {
  id: string;
  placeholder: string;
  valor: string;
  aoMudar: (valor: string) => void;
  tipo?: string;
  obrigatorio?: boolean;
}

// Input de texto estilizado com placeholder e foco azul.
function CampoTexto({
  id,
  placeholder,
  valor,
  aoMudar,
  tipo = 'text',
  obrigatorio = false
}: CampoTextoProps) {
  return (
    <input
      id={id}
      type={tipo}
      placeholder={placeholder}
      required={obrigatorio}
      value={valor}
      onChange={(evento) => aoMudar(evento.target.value)}
      className="w-full rounded-xl border border-borda bg-fundo/40 px-3 py-3 text-base text-texto placeholder:text-muted outline-none transition-colors focus:border-destaque sm:px-4"
    />
  );
}