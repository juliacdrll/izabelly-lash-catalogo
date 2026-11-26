import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'
import { CERTIFICADOS } from './data/catalogo'
import * as P from './pages/paginas'
import { Assinatura } from './components/ui'
import { Icone } from './components/Icone'
import { LightboxProvider, useLightbox } from './components/Lightbox'
import { linkWhatsApp, mensagemGeral } from './lib/links'

type Pagina = { id: string; titulo: string; fundo: string; Comp: ComponentType<P.PropsPagina> }

const PAGINAS: Pagina[] = [
  { id: 'capa', titulo: 'Capa', fundo: 'bg-offwhite', Comp: P.Capa },
  { id: 'sobre', titulo: 'Sobre a profissional', fundo: 'bg-offwhite', Comp: P.Sobre },
  { id: 'sobrancelhas', titulo: 'Design de sobrancelhas', fundo: 'bg-offwhite', Comp: P.Sobrancelhas },
  { id: 'cilios', titulo: 'Cílios: Mega Fox e Fox', fundo: 'bg-offwhite', Comp: P.Cilios1 },
  { id: 'cilios-2', titulo: 'Cílios: Mega 5D Capping e 3D Marrom', fundo: 'bg-blush', Comp: P.Cilios2 },
  { id: 'cilios-3', titulo: 'Cílios: Egípcio 5D e Shine 6D', fundo: 'bg-offwhite', Comp: P.Cilios3 },
  { id: 'cilios-4', titulo: 'Cílios: Volume Brasileiro Y e Powerfull 8D', fundo: 'bg-offwhite', Comp: P.Cilios4 },
  { id: 'manutencao', titulo: 'Manutenção', fundo: 'bg-nude', Comp: P.Manutencao },
  ...(CERTIFICADOS.length ? [{ id: 'certificacoes', titulo: 'Certificações', fundo: 'bg-offwhite', Comp: P.Certificacoes }] : []),
  { id: 'regras', titulo: 'Regras de atendimento', fundo: 'bg-offwhite', Comp: P.Regras },
  { id: 'pagamento', titulo: 'Formas de pagamento', fundo: 'bg-blush', Comp: P.Pagamento },
  { id: 'localizacao', titulo: 'Onde me encontrar', fundo: 'bg-offwhite', Comp: P.Localizacao },
]

const indiceDoHash = () => {
  const id = window.location.hash.replace('#', '')
  const i = PAGINAS.findIndex((p) => p.id === id)
  return i < 0 ? 0 : i
}

export default function App() {
  return (
    <LightboxProvider>
      <Catalogo />
    </LightboxProvider>
  )
}

function Catalogo() {
  const [indice, setIndice] = useState(indiceDoHash)
  const [direcao, setDirecao] = useState<'next' | 'prev'>('next')
  const [menu, setMenu] = useState(false)
  const atual = useRef(indice)
  const { aberto: lightboxAberto } = useLightbox()

  const mostrar = useCallback((i: number) => {
    if (i === atual.current) return
    setDirecao(i > atual.current ? 'next' : 'prev')
    atual.current = i
    setIndice(i)
    window.scrollTo({ top: 0 })
  }, [])

  const ir = useCallback((i: number) => {
    if (i < 0 || i >= PAGINAS.length) return
    setMenu(false)
    const id = PAGINAS[i].id
    if (window.location.hash !== `#${id}`) window.location.hash = id
    else mostrar(i)
  }, [mostrar])

  const irPara = useCallback((id: string) => ir(PAGINAS.findIndex((p) => p.id === id)), [ir])

  useEffect(() => {
    const onHash = () => mostrar(indiceDoHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [mostrar])

  useEffect(() => {
    document.title = indice === 0 ? 'Izabelly Lash · Catálogo' : `${PAGINAS[indice].titulo} · Izabelly Lash`
  }, [indice])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxAberto) return
      if (menu && e.key === 'Escape') return setMenu(false)
      if (menu) return
      const alvo = e.target as HTMLElement
      if (alvo.closest('input, textarea, select')) return
      if (e.key === 'ArrowRight') ir(atual.current + 1)
      if (e.key === 'ArrowLeft') ir(atual.current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [ir, menu, lightboxAberto])

  // Deslizar para os lados vira a página
  const toque = useRef<{ x: number; y: number; ignorar: boolean } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    toque.current = { x: t.clientX, y: t.clientY, ignorar: !!(e.target as HTMLElement).closest('[data-noswipe]') }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const t = toque.current
    toque.current = null
    if (!t || t.ignorar || lightboxAberto || menu) return
    const dx = e.changedTouches[0].clientX - t.x
    const dy = e.changedTouches[0].clientY - t.y
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) ir(atual.current + (dx < 0 ? 1 : -1))
  }

  const pagina = PAGINAS[indice]
  const Comp = pagina.Comp

  return (
    <div className={`min-h-[100svh] transition-colors duration-500 ${pagina.fundo}`} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <Topo naCapa={indice === 0} abrirMenu={() => setMenu(true)} irCapa={() => ir(0)} />
      <div className="overflow-x-clip">
        <main key={pagina.id} className={direcao === 'next' ? 'pagina-next' : 'pagina-prev'} aria-live="polite">
          <Comp numero={indice + 1} irPara={irPara} />
        </main>
      </div>
      <BotaoContato />
      <Paginador indice={indice} total={PAGINAS.length} titulo={pagina.titulo} ir={ir} abrirMenu={() => setMenu(true)} />
      {menu && <Sumario indice={indice} ir={ir} fechar={() => setMenu(false)} />}
    </div>
  )
}

function Topo({ naCapa, abrirMenu, irCapa }: { naCapa: boolean; abrirMenu: () => void; irCapa: () => void }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-4 py-3 sm:px-8">
        <button
          onClick={irCapa}
          className={`pointer-events-auto rounded-full bg-offwhite/85 px-3 py-2 pb-3 backdrop-blur transition-opacity ${naCapa ? 'invisible opacity-0' : 'opacity-100'}`}
          aria-label="Voltar para a capa"
        >
          <Assinatura tamanho="p" />
        </button>
        <button
          onClick={abrirMenu}
          className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full bg-offwhite/85 px-4 text-[14px] font-semibold backdrop-blur hover:bg-blush"
        >
          <Icone nome="menu" />
          Sumário
        </button>
      </div>
    </header>
  )
}

function Paginador({ indice, total, titulo, ir, abrirMenu }: { indice: number; total: number; titulo: string; ir: (i: number) => void; abrirMenu: () => void }) {
  return (
    <nav aria-label="Navegação entre páginas" className="fixed inset-x-0 bottom-0 z-30 border-t border-champagne/50 bg-offwhite/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
      <div className="relative h-[2px] bg-champagne/30">
        <div className="absolute inset-y-0 left-0 bg-rose transition-[width] duration-500" style={{ width: `${((indice + 1) / total) * 100}%` }} />
      </div>
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-2 px-3 py-2 sm:px-8">
        <button
          onClick={() => ir(indice - 1)}
          disabled={indice === 0}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold disabled:opacity-30 enabled:hover:bg-blush"
          aria-label="Página anterior"
        >
          <Icone nome="seta-esq" />
          <span className="hidden sm:inline">Anterior</span>
        </button>
        <button onClick={abrirMenu} className="flex min-h-11 min-w-0 flex-col items-center rounded-xl px-3 leading-tight hover:bg-blush/60">
          <span className="font-serif text-[17px] whitespace-nowrap">
            <span className="text-rose-escuro italic">{String(indice + 1).padStart(2, '0')}</span>
            <span className="text-cacau/50"> / {String(total).padStart(2, '0')}</span>
          </span>
          <span className="max-w-[46vw] truncate text-[12px] text-cacau/70 sm:max-w-none">{titulo}</span>
        </button>
        <button
          onClick={() => ir(indice + 1)}
          disabled={indice === total - 1}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-cacau px-4 text-[14px] font-semibold text-offwhite disabled:opacity-30 enabled:hover:bg-rose-escuro"
          aria-label="Próxima página"
        >
          <span className="hidden sm:inline">Próxima</span>
          <Icone nome="seta-dir" />
        </button>
      </div>
    </nav>
  )
}

function BotaoContato() {
  return (
    <a
      href={linkWhatsApp(mensagemGeral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Izabelly pelo WhatsApp"
      className="fixed right-4 bottom-[calc(84px+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-rose text-offwhite shadow-[0_8px_24px_-8px_rgba(73,53,47,0.55)] transition-transform hover:scale-105 hover:bg-rose-escuro sm:right-8"
    >
      <Icone nome="mensagem" className="size-7" />
    </a>
  )
}

function Sumario({ indice, ir, fechar }: { indice: number; ir: (i: number) => void; fechar: () => void }) {
  const fecharRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    fecharRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])
  return (
    <div role="dialog" aria-modal="true" aria-label="Sumário" className="fade-in fixed inset-0 z-50 overflow-y-auto bg-offwhite">
      <div className="mx-auto flex min-h-full max-w-[720px] flex-col px-6 pt-[max(20px,env(safe-area-inset-top))] pb-12">
        <div className="flex items-center justify-between">
          <Assinatura tamanho="p" />
          <button ref={fecharRef} onClick={fechar} className="grid size-11 place-items-center rounded-full hover:bg-blush" aria-label="Fechar sumário">
            <Icone nome="fechar" />
          </button>
        </div>
        <h2 className="mt-10 font-serif text-[clamp(44px,12vw,64px)] leading-none font-medium">Sumário</h2>
        <ol className="mt-8">
          {PAGINAS.map((p, i) => (
            <li key={p.id}>
              <button
                onClick={() => ir(i)}
                aria-current={i === indice ? 'page' : undefined}
                className={`flex w-full items-baseline gap-5 border-b border-champagne/60 py-4 text-left transition-colors hover:bg-blush/50 ${i === indice ? 'text-rose-escuro' : ''}`}
              >
                <span className="w-8 shrink-0 font-serif text-[20px] text-rose italic">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif text-[24px] leading-tight">{p.titulo}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
