import type { ReactNode } from 'react'
import { Icone } from './Icone'
import { useLightbox, type ItemGaleria } from './Lightbox'
import { formatarPreco, linkWhatsApp, mensagemServico } from '../lib/links'
import type { ServicoCilios } from '../data/catalogo'

/** Assinatura da marca: "Izabelly" em serifa + "Lash" em caligrafia, como na apostila. */
export function Assinatura({ tamanho = 'g', className = '' }: { tamanho?: 'p' | 'g'; className?: string }) {
  const g = tamanho === 'g'
  return (
    <span className={`relative inline-block leading-none ${className}`} aria-label="Izabelly Lash">
      <span aria-hidden className={`font-serif font-medium tracking-[0.02em] ${g ? 'text-[clamp(52px,14vw,88px)]' : 'text-[22px]'}`}>
        Izabelly
      </span>
      <span
        aria-hidden
        className={`absolute font-script text-rose ${g ? '-right-3 -bottom-[0.55em] text-[clamp(40px,10.5vw,66px)]' : '-right-2 -bottom-[0.55em] text-[17px]'}`}
      >
        Lash
      </span>
    </span>
  )
}

/** Fólio de revista: número da página + nome da seção. */
export function Folio({ numero, secao }: { numero: number; secao: string }) {
  return (
    <div className="flex items-baseline gap-3 text-[13px] text-cacau/70">
      <span className="font-serif text-lg text-rose italic">{String(numero).padStart(2, '0')}</span>
      <span className="h-px w-8 translate-y-[-4px] bg-champagne" />
      <span>{secao}</span>
    </div>
  )
}

export function Titulo({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-serif text-[clamp(38px,9vw,56px)] leading-[1.02] font-medium ${className}`}>{children}</h2>
}

/** Foto que abre ampliada ao toque. */
export function FotoAmpliavel({
  item,
  galeria,
  className = '',
  imgClassName = '',
  posicao = 'center',
}: {
  item: ItemGaleria
  galeria?: ItemGaleria[]
  className?: string
  imgClassName?: string
  posicao?: string
}) {
  const { abrir } = useLightbox()
  const lista = galeria ?? [item]
  const indice = Math.max(0, lista.findIndex((g) => g.src === item.src && g.alt === item.alt))
  return (
    <button
      type="button"
      onClick={() => abrir(lista, indice)}
      className={`group relative block overflow-hidden bg-nude ${className}`}
      aria-label={`Ampliar foto: ${item.alt}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: posicao }}
        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${imgClassName}`}
      />
      <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-offwhite/85 text-cacau shadow-sm">
        <Icone nome="lupa" className="size-[18px]" />
      </span>
    </button>
  )
}

export function BotaoAgendar({ servico, className = '', claro = false }: { servico: string; className?: string; claro?: boolean }) {
  return (
    <a
      href={linkWhatsApp(mensagemServico(servico))}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition-colors ${
        claro ? 'bg-offwhite text-cacau hover:bg-blush' : 'bg-cacau text-offwhite hover:bg-rose-escuro'
      } ${className}`}
    >
      <Icone nome="mensagem" className="size-5" />
      Agendar pelo WhatsApp
    </a>
  )
}

export function Precos({ aplicacao, manutencao }: { aplicacao: number; manutencao: number }) {
  return (
    <dl className="grid grid-cols-2 border-y border-champagne/70">
      <div className="py-3 pr-4">
        <dt className="text-[13px] text-cacau/70">Aplicação</dt>
        <dd className="font-serif text-[30px] leading-tight font-medium whitespace-nowrap">{formatarPreco(aplicacao)}</dd>
      </div>
      <div className="border-l border-champagne/70 py-3 pl-4">
        <dt className="text-[13px] text-cacau/70">Manutenção</dt>
        <dd className="font-serif text-[30px] leading-tight font-medium whitespace-nowrap">{formatarPreco(manutencao)}</dd>
      </div>
    </dl>
  )
}

/** Moldura única de todas as fotos de cílios: arco com filete champagne, sempre 3:4. */
export function MolduraFoto({ item, galeria, posicao = '50% 30%' }: { item: ItemGaleria; galeria: ItemGaleria[]; posicao?: string }) {
  return (
    <div className="w-full max-w-[340px] rounded-[26px] border border-champagne p-2">
      <div className="rounded-[18px] border border-champagne/60 p-1.5">
        <FotoAmpliavel item={item} galeria={galeria} className="aspect-[3/4] w-full rounded-[12px]" posicao={posicao} />
      </div>
    </div>
  )
}

/** Um procedimento de cílios: foto na moldura padrão, nome, descrição, valores e agendamento. */
export function ProcedimentoCilios({ s, galeria }: { s: ServicoCilios; galeria: ItemGaleria[] }) {
  return (
    <article id={s.id} className="flex flex-col items-center gap-7 text-center">
      <MolduraFoto item={{ src: s.foto.src, alt: s.foto.alt, legenda: s.nome }} galeria={galeria} />
      <div className="flex w-full flex-col items-center gap-5">
        <h3 className="font-serif text-[clamp(40px,10vw,54px)] leading-[0.98] font-medium">{s.nome}</h3>
        <p className="max-w-[40ch] text-[16px] leading-relaxed text-cacau/85">{s.descricao}</p>
        <div className="w-full max-w-[360px]">
          <Precos aplicacao={s.aplicacao} manutencao={s.manutencao} />
        </div>
        <BotaoAgendar servico={s.nome} />
      </div>
    </article>
  )
}
