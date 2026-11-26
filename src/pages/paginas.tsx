import type { ReactNode } from 'react'
import { CERTIFICADOS, CILIOS, CONTATO, FOTOS, REGRAS, SOBRANCELHAS } from '../data/catalogo'
import { Assinatura, BotaoAgendar, Folio, FotoAmpliavel, ProcedimentoCilios, Titulo } from '../components/ui'
import { Icone } from '../components/Icone'
import type { ItemGaleria } from '../components/Lightbox'
import { formatarPreco, linkWhatsApp, MAPS, mensagemGeral } from '../lib/links'

export type PropsPagina = { numero: number; irPara: (id: string) => void }

const galeriaCilios: ItemGaleria[] = CILIOS.map((s) => ({ src: s.foto.src, alt: s.foto.alt, legenda: s.nome }))

function Miolo({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1120px] px-5 pt-24 pb-44 sm:px-8 ${className}`}>{children}</div>
}

/* ───────── 01 · Capa ───────── */
export function Capa({ irPara }: PropsPagina) {
  return (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-5 pt-[max(56px,env(safe-area-inset-top))] pb-28 text-center">
      <div className="absolute inset-x-0 bottom-0 h-[44%] bg-blush" aria-hidden />
      <Assinatura className="relative mb-[clamp(28px,5svh,48px)]" />
      <div
        className="relative rounded-t-full border border-champagne p-2.5"
        style={{ width: 'max(210px, min(74vw, 380px, calc((100svh - 470px) * 0.75)))' }}
      >
        <div className="capa-foto arco aspect-[3/4] overflow-hidden bg-nude">
          <img src={FOTOS.capa} alt="Olhar com extensão de cílios feita por Izabelly" className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="capa-texto relative mt-[clamp(20px,3.5svh,32px)] flex flex-col items-center gap-3">
        <h1 className="font-serif text-[clamp(34px,9vw,52px)] leading-[1.02] font-medium">Catálogo de procedimentos</h1>
        <p className="font-serif text-[clamp(20px,5vw,24px)] text-cacau/85 italic">Realce sua beleza, valorize sua essência.</p>
        <button
          onClick={() => irPara('sobre')}
          className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-cacau px-7 text-[15px] font-semibold text-offwhite transition-colors hover:bg-rose-escuro"
        >
          Abrir o catálogo
          <Icone nome="seta-dir" className="size-4" />
        </button>
      </div>
    </section>
  )
}

/* ───────── 02 · Sobre ───────── */
export function Sobre({ numero }: PropsPagina) {
  const fotos: ItemGaleria[] = [
    { src: FOTOS.izabelly, alt: 'Izabelly, lash designer', legenda: 'Izabelly' },
    { src: FOTOS.izabellyApostila, alt: 'Izabelly no seu espaço de atendimento', legenda: 'Izabelly no espaço de atendimento' },
  ]
  return (
    <Miolo>
      <Folio numero={numero} secao="Sobre a profissional" />
      <div className="mt-8 grid gap-12 md:grid-cols-[1fr_1.05fr] md:items-center md:gap-16">
        <div className="relative pr-10 pb-16 md:pr-14">
          <div className="absolute top-10 right-0 bottom-0 left-12 bg-nude" aria-hidden />
          <FotoAmpliavel item={fotos[0]} galeria={fotos} className="relative aspect-[4/5]" posicao="50% 30%" />
          <div className="absolute right-0 bottom-0 w-[40%] border-[5px] border-offwhite shadow-[0_10px_30px_-12px_rgba(73,53,47,0.45)]">
            <FotoAmpliavel item={fotos[1]} galeria={fotos} className="aspect-[3/4]" posicao="50% 35%" />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <Titulo>Prazer, sou a Izabelly!</Titulo>
          <p className="font-serif text-[24px] leading-snug text-cacau italic">
            Acredito que um olhar bem cuidado muda a forma como a gente se vê no espelho. E é por isso que eu amo o que faço.
          </p>
          <p className="max-w-[52ch] text-[16px] leading-relaxed text-cacau/85">
            Sou Lash Designer e Designer de Sobrancelhas, e cada atendimento começa olhando para você: o formato dos seus olhos, o
            desenho natural das suas sobrancelhas e o resultado que combina com o seu jeito e a sua rotina.
          </p>
          <p className="max-w-[52ch] text-[16px] leading-relaxed text-cacau/85">
            Trabalho com calma, carinho e atenção a cada fio, porque é no detalhe que um procedimento vira experiência. Meu desejo é
            que você deite na maca, relaxe e levante se sentindo ainda mais você: com a autoestima lá em cima e um olhar que é só seu.
          </p>
          <p className="font-serif text-[22px] text-rose-escuro italic">Vai ser um prazer cuidar do seu olhar.</p>
          <Assinatura tamanho="p" className="mt-1 self-start" />
        </div>
      </div>
    </Miolo>
  )
}

/* ───────── 03 · Sobrancelhas ───────── */
export function Sobrancelhas({ numero }: PropsPagina) {
  return (
    <Miolo>
      <Folio numero={numero} secao="Design de sobrancelhas" />
      <Titulo className="mt-6 max-w-[14ch]">Design de sobrancelhas</Titulo>
      <p className="mt-4 max-w-[48ch] text-cacau/85">O desenho certo emoldura o olhar. Dois procedimentos, pensados para o seu rosto.</p>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-10">
        {SOBRANCELHAS.map((s) => (
          <article key={s.id} id={s.id} className="flex flex-col items-center gap-6 text-center">
            <div className="w-full max-w-[400px] rounded-t-full border border-champagne p-2.5">
              <div className="arco flex flex-col items-center justify-end gap-4 bg-blush px-6 pt-24 pb-9">
                <h3 className="font-serif text-[clamp(38px,9.5vw,50px)] leading-[0.98] font-medium">{s.nome}</h3>
                <span className="h-px w-12 bg-rose/60" aria-hidden />
                <p className="font-serif text-[34px] leading-none font-medium whitespace-nowrap text-rose-escuro">{formatarPreco(s.preco)}</p>
              </div>
            </div>
            <p className="max-w-[38ch] text-[16px] leading-relaxed text-cacau/85">{s.descricao}</p>
            <BotaoAgendar servico={s.nome} />
          </article>
        ))}
      </div>
    </Miolo>
  )
}

/* ───────── 04–07 · Extensão de cílios ───────── */
function CabecalhoCilios({ numero, parte }: { numero: number; parte: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Folio numero={numero} secao="Extensão de cílios" />
      <span className="text-[13px] text-cacau/60 whitespace-nowrap">{parte} de 4</span>
    </div>
  )
}

function ParCilios({ a, b }: { a: number; b: number }) {
  return (
    <div className="mt-10 grid gap-16 md:grid-cols-2 md:gap-10">
      <ProcedimentoCilios s={CILIOS[a]} galeria={galeriaCilios} />
      <ProcedimentoCilios s={CILIOS[b]} galeria={galeriaCilios} />
    </div>
  )
}

export function Cilios1({ numero }: PropsPagina) {
  return (
    <Miolo>
      <CabecalhoCilios numero={numero} parte={1} />
      <Titulo className="mt-6">Extensão de cílios</Titulo>
      <p className="mt-4 max-w-[50ch] text-cacau/85">
        Oito técnicas, do efeito natural ao volume máximo. Cada uma com o valor da aplicação e da manutenção. Toque nas fotos para ver de perto.
      </p>
      <ParCilios a={0} b={1} />
    </Miolo>
  )
}

export function Cilios2({ numero }: PropsPagina) {
  return (
    <Miolo>
      <CabecalhoCilios numero={numero} parte={2} />
      <ParCilios a={2} b={3} />
    </Miolo>
  )
}

export function Cilios3({ numero }: PropsPagina) {
  return (
    <Miolo>
      <CabecalhoCilios numero={numero} parte={3} />
      <ParCilios a={4} b={5} />
    </Miolo>
  )
}

export function Cilios4({ numero }: PropsPagina) {
  return (
    <Miolo>
      <CabecalhoCilios numero={numero} parte={4} />
      <ParCilios a={6} b={7} />
    </Miolo>
  )
}

/* ───────── 08 · Manutenção ───────── */
export function Manutencao({ numero }: PropsPagina) {
  const dias = Array.from({ length: 29 }, (_, i) => i)
  const pct = (d: number) => `${(d / 28) * 100}%`
  const motivos = [
    { t: 'Os fios naturais se renovam', d: 'Os cílios naturais caem e nascem o tempo todo. Quando um fio cai, a extensão aplicada nele cai junto.' },
    { t: 'Volume e simetria', d: 'Na manutenção, as falhas são preenchidas e os fios que cresceram são ajustados, mantendo o desenho do olhar.' },
    { t: 'Cuidado com os seus cílios', d: 'Fios crescidos ficam pesados e desalinhados. Manter o prazo protege os cílios naturais e o resultado.' },
  ]
  return (
    <Miolo>
      <Folio numero={numero} secao="Manutenção" />
      <Titulo className="mt-6 max-w-[16ch]">A manutenção mantém o olhar sempre bonito</Titulo>

      <figure className="mt-10 rounded-[28px] bg-offwhite p-6 shadow-[0_1px_0_var(--color-champagne)] sm:p-9">
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <span className="text-[15px] text-cacau/80">Período recomendado após a aplicação</span>
          <span className="font-serif text-[clamp(40px,11vw,64px)] leading-none font-medium text-rose-escuro whitespace-nowrap">15 a 21 dias</span>
        </figcaption>
        <div className="relative mt-10 mb-12 h-14" role="img" aria-label="Linha do tempo: aplicação no dia zero e manutenção recomendada entre o 15º e o 21º dia">
          <div className="absolute inset-x-0 top-1/2 h-px bg-champagne" />
          <div className="absolute top-1/2 h-10 -translate-y-1/2 rounded-full bg-blush" style={{ left: pct(15), width: `calc(${pct(21)} - ${pct(15)})` }} />
          {dias.map((d) => (
            <span
              key={d}
              className={`absolute top-1/2 w-px -translate-y-1/2 ${d % 7 === 0 ? 'h-5 bg-cacau/50' : 'h-2.5 bg-champagne'}`}
              style={{ left: pct(d) }}
            />
          ))}
          <span className="absolute top-1/2 left-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cacau" />
          <span className="absolute top-full left-0 mt-2 -translate-x-[10%] text-[13px] whitespace-nowrap">Aplicação</span>
          <span className="absolute top-full mt-2 -translate-x-1/2 text-[13px] font-semibold text-rose-escuro" style={{ left: pct(15) }}>15</span>
          <span className="absolute top-full mt-2 -translate-x-1/2 text-[13px] font-semibold text-rose-escuro" style={{ left: pct(21) }}>21</span>
          <span className="absolute top-full right-0 mt-2 text-[13px] whitespace-nowrap text-cacau/60">28 dias</span>
        </div>
      </figure>

      <ol className="mt-12 grid gap-8 md:grid-cols-3">
        {motivos.map((m) => (
          <li key={m.t} className="flex flex-col gap-2 border-t border-champagne pt-5">
            <h3 className="font-serif text-[26px] leading-tight font-medium">{m.t}</h3>
            <p className="text-cacau/85">{m.d}</p>
          </li>
        ))}
      </ol>
      <BotaoAgendar servico="Manutenção de cílios" className="mt-10" />
    </Miolo>
  )
}

/* ───────── 09 · Certificações (aparece quando houver certificados) ───────── */
export function Certificacoes({ numero }: PropsPagina) {
  const galeria: ItemGaleria[] = CERTIFICADOS.map((c) => ({
    src: c.src,
    alt: `Certificado: ${c.curso}`,
    legenda: [c.curso, c.instituicao, c.ano].filter(Boolean).join(', '),
  }))
  return (
    <Miolo>
      <Folio numero={numero} secao="Certificações" />
      <Titulo className="mt-6 max-w-[18ch]">Qualificação e dedicação em cada detalhe.</Titulo>
      <p className="mt-4 text-cacau/85">Toque em um certificado para ampliar.</p>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICADOS.map((c, i) => (
          <li key={c.src} className="flex flex-col gap-3">
            <FotoAmpliavel item={galeria[i]} galeria={galeria} className="aspect-[4/3] rounded-sm border border-champagne" imgClassName="!object-contain bg-offwhite p-2" />
            <div>
              <p className="font-serif text-[22px] leading-tight font-medium">{c.curso}</p>
              {(c.instituicao || c.ano) && <p className="text-[14px] text-cacau/70">{[c.instituicao, c.ano].filter(Boolean).join(', ')}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Miolo>
  )
}

/* ───────── 10 · Regras ───────── */
export function Regras({ numero }: PropsPagina) {
  return (
    <Miolo>
      <Folio numero={numero} secao="Regras de atendimento" />
      <Titulo className="mt-6">Regras de atendimento</Titulo>
      <p className="mt-4 max-w-[48ch] text-cacau/85">Combinados simples para que cada horário seja tranquilo para você e para as próximas clientes.</p>
      <ul className="mt-10 grid gap-x-12 gap-y-2 md:grid-cols-2">
        {REGRAS.map((r) => (
          <li key={r.titulo} className="flex gap-5 border-b border-champagne/60 py-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-blush text-rose-escuro">
              <Icone nome={r.icone} className="size-[22px]" />
            </span>
            <div>
              <h3 className="font-serif text-[24px] leading-tight font-medium">{r.titulo}</h3>
              <p className="mt-1 text-cacau/85">{r.texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </Miolo>
  )
}

/* ───────── 11 · Pagamento ───────── */
export function Pagamento({ numero }: PropsPagina) {
  const formas = [
    { nome: 'Pix', icone: 'pix' as const },
    { nome: 'Dinheiro', icone: 'dinheiro' as const },
    { nome: 'Cartão', icone: 'cartao' as const },
  ]
  return (
    <Miolo>
      <Folio numero={numero} secao="Formas de pagamento" />
      <Titulo className="mt-6">Formas de pagamento</Titulo>
      <p className="mt-4 max-w-[44ch] text-cacau/85">Escolha a forma mais prática para você no dia do atendimento.</p>
      <ul className="mt-12 grid grid-cols-3 gap-3 sm:gap-6">
        {formas.map((f) => (
          <li key={f.nome} className="arco flex flex-col items-center gap-4 bg-offwhite px-2 pt-10 pb-8 text-center sm:pt-16 sm:pb-12">
            <span className="grid size-16 place-items-center rounded-full border border-champagne text-rose-escuro sm:size-24">
              <Icone nome={f.icone} className="size-8 sm:size-11" />
            </span>
            <span className="font-serif text-[clamp(22px,6vw,34px)] leading-none font-medium">{f.nome}</span>
          </li>
        ))}
      </ul>
    </Miolo>
  )
}

/* ───────── 12 · Localização ───────── */
const ARTIFACT = import.meta.env.VITE_ARTIFACT === 'true'

function MapaIlustrado() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden>
      <rect width="400" height="260" fill="#EADBD0" />
      <g stroke="#FFFDFB" strokeLinecap="round" fill="none">
        <path d="M-10 70 C120 60 200 110 410 90" strokeWidth="14" />
        <path d="M60 -10 C80 100 70 180 110 270" strokeWidth="10" />
        <path d="M250 -10 C240 80 280 170 260 270" strokeWidth="12" />
        <path d="M-10 190 C120 200 260 170 410 210" strokeWidth="9" />
        <path d="M150 90 L170 270" strokeWidth="6" />
        <path d="M300 95 L400 140" strokeWidth="6" />
      </g>
      <path d="M-10 238 C90 222 180 250 410 232" stroke="#F4DCE2" strokeWidth="18" fill="none" />
      <g transform="translate(205 128)">
        <ellipse cx="0" cy="34" rx="14" ry="4" fill="#49352F" opacity=".18" />
        <path d="M0 32 C-16 10 -20 2 -20 -8 a20 20 0 0 1 40 0 C20 2 16 10 0 32z" fill="#B9828E" />
        <circle cx="0" cy="-8" r="7" fill="#FFFDFB" />
      </g>
    </svg>
  )
}

export function Localizacao({ numero }: PropsPagina) {
  return (
    <Miolo>
      <Folio numero={numero} secao="Localização" />
      <Titulo className="mt-6">Onde me encontrar</Titulo>
      <div className="mt-8 grid gap-10 md:grid-cols-[1.25fr_1fr] md:gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
            <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full bg-blush text-rose-escuro">
              <Icone nome="pin" />
            </span>
            <address className="not-italic">
              <p className="font-serif text-[26px] leading-tight font-medium">{CONTATO.endereco}</p>
              <p className="text-cacau/75">{CONTATO.cidade}</p>
            </address>
          </div>
          <div data-noswipe className="aspect-[4/3] overflow-hidden rounded-[22px] border border-champagne bg-nude md:aspect-[16/11]">
            {ARTIFACT ? (
              <a href={MAPS.abrir} target="_blank" rel="noopener noreferrer" aria-label="Abrir o endereço no Google Maps" className="block h-full">
                <MapaIlustrado />
              </a>
            ) : (
              <iframe title="Mapa: Rua José Gori, 86, Rio Acima" src={MAPS.embed} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={MAPS.abrir} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cacau px-6 text-[15px] font-semibold text-offwhite hover:bg-rose-escuro">
              <Icone nome="pin" /> Abrir no Google Maps
            </a>
            <a href={MAPS.rota} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-cacau/30 px-6 text-[15px] font-semibold hover:bg-blush">
              <Icone nome="rota" /> Como chegar
            </a>
          </div>
        </div>
        <figure className="flex flex-col gap-3">
          <FotoAmpliavel item={{ src: FOTOS.espaco, alt: 'Espaço de atendimento Izabelly Lash', legenda: 'O espaço de atendimento' }} className="arco aspect-[4/5]" posicao="50% 60%" />
          <figcaption className="font-serif text-[20px] text-cacau/80 italic">O espaço de atendimento</figcaption>
        </figure>
      </div>

      <div className="mt-16 flex flex-col items-center gap-5 border-t border-champagne pt-12 text-center">
        <Assinatura tamanho="p" className="mb-3" />
        <p className="font-serif text-[24px] italic">Realce sua beleza, valorize sua essência.</p>
        <a href={linkWhatsApp(mensagemGeral)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-rose px-7 text-[15px] font-semibold text-offwhite hover:bg-rose-escuro">
          <Icone nome="mensagem" /> Agendar meu horário
        </a>
      </div>
    </Miolo>
  )
}
