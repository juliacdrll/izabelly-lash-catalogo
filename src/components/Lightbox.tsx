import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icone } from './Icone'

export type ItemGaleria = { src: string; alt: string; legenda?: string }
type Estado = { itens: ItemGaleria[]; indice: number } | null
type Ctx = { abrir: (itens: ItemGaleria[], indice?: number) => void; aberto: boolean }

const LightboxCtx = createContext<Ctx>({ abrir: () => {}, aberto: false })
export const useLightbox = () => useContext(LightboxCtx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(null)
  const abrir = useCallback((itens: ItemGaleria[], indice = 0) => setEstado({ itens, indice }), [])
  return (
    <LightboxCtx.Provider value={{ abrir, aberto: estado !== null }}>
      {children}
      {estado && <Visor estado={estado} setEstado={setEstado} />}
    </LightboxCtx.Provider>
  )
}

function Visor({ estado, setEstado }: { estado: NonNullable<Estado>; setEstado: (e: Estado) => void }) {
  const { itens, indice } = estado
  const item = itens[indice]
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const fecharRef = useRef<HTMLButtonElement>(null)
  const toque = useRef<{ x: number; y: number } | null>(null)

  const fechar = useCallback(() => setEstado(null), [setEstado])
  const ir = useCallback(
    (d: number) => {
      setZoom(null)
      setEstado({ itens, indice: (indice + d + itens.length) % itens.length })
    },
    [itens, indice, setEstado],
  )

  useEffect(() => {
    const anterior = document.activeElement as HTMLElement | null
    fecharRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      anterior?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar()
      if (itens.length > 1 && e.key === 'ArrowRight') ir(1)
      if (itens.length > 1 && e.key === 'ArrowLeft') ir(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [fechar, ir, itens.length])

  const alternarZoom = (e: React.MouseEvent<HTMLImageElement>) => {
    if (zoom) return setZoom(null)
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fade-in fixed inset-0 z-[60] flex flex-col bg-cacau/95 text-offwhite"
      onTouchStart={(e) => (toque.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const t = toque.current
        if (!t || zoom || itens.length < 2) return
        const dx = e.changedTouches[0].clientX - t.x
        const dy = e.changedTouches[0].clientY - t.y
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) ir(dx < 0 ? 1 : -1)
      }}
    >
      <div className="flex items-center justify-between gap-4 px-4 pt-[max(12px,env(safe-area-inset-top))] pb-2">
        <p className="text-sm text-offwhite/80">
          {itens.length > 1 ? `${indice + 1} de ${itens.length}` : 'Toque na foto para ampliar'}
        </p>
        <button
          ref={fecharRef}
          onClick={fechar}
          className="grid size-11 place-items-center rounded-full bg-offwhite/10 hover:bg-offwhite/20"
          aria-label="Fechar"
        >
          <Icone nome="fechar" className="size-5" />
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden" onClick={(e) => e.target === e.currentTarget && fechar()}>
        <img
          src={item.src}
          alt={item.alt}
          onClick={alternarZoom}
          className="absolute inset-0 m-auto max-h-full max-w-full object-contain transition-transform duration-300"
          style={{
            transform: zoom ? 'scale(2.2)' : 'none',
            transformOrigin: zoom ? `${zoom.x}% ${zoom.y}%` : 'center',
            cursor: zoom ? 'zoom-out' : 'zoom-in',
          }}
        />
        {itens.length > 1 && (
          <>
            <button onClick={() => ir(-1)} aria-label="Foto anterior" className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-offwhite/15 hover:bg-offwhite/25">
              <Icone nome="seta-esq" className="size-5" />
            </button>
            <button onClick={() => ir(1)} aria-label="Próxima foto" className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-offwhite/15 hover:bg-offwhite/25">
              <Icone nome="seta-dir" className="size-5" />
            </button>
          </>
        )}
      </div>

      <p className="px-5 pt-3 pb-[max(16px,env(safe-area-inset-bottom))] text-center font-serif text-xl italic">
        {item.legenda ?? item.alt}
      </p>
    </div>
  )
}
