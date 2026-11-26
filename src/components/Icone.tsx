export type NomeIcone =
  | 'fechar' | 'seta-esq' | 'seta-dir' | 'menu' | 'mensagem' | 'pin' | 'rota' | 'lupa'
  | 'relogio' | 'ampulheta' | 'calendario' | 'carteira' | 'olho' | 'mao' | 'ciclo'
  | 'pix' | 'dinheiro' | 'cartao'

const P: Record<NomeIcone, React.ReactNode> = {
  fechar: <path d="M6 6l12 12M18 6L6 18" />,
  'seta-esq': <path d="M15 5l-7 7 7 7" />,
  'seta-dir': <path d="M9 5l7 7-7 7" />,
  menu: <path d="M4 8h16M4 16h11" />,
  mensagem: (
    <>
      <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.5z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  rota: <path d="M5 19c4 0 4-6 7-6s3 6 7 6M5 19a2 2 0 1 1 0-.01M19 5l-2.5 2.5M19 5l-2.5-2.5M19 5h-6" />,
  lupa: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5M11 8.5v5M8.5 11h5" />
    </>
  ),
  relogio: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  ampulheta: <path d="M7 3.5h10M7 20.5h10M8 3.5c0 5 8 5 8 8.5s-8 3.5-8 8.5M16 3.5c0 5-8 5-8 8.5s8 3.5 8 8.5" />,
  calendario: (
    <>
      <rect x="4" y="5.5" width="16" height="15" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 15l2 2 4-4" />
    </>
  ),
  carteira: (
    <>
      <path d="M4 7.5h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2h10" />
      <circle cx="16" cy="14" r="1" />
    </>
  ),
  olho: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.8" />
      <path d="M6 7.5L4.5 5.5M9.5 6.2L9 4M14.5 6.2L15 4M18 7.5l1.5-2" />
    </>
  ),
  mao: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M6 6l12 12" />
    </>
  ),
  ciclo: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <path d="M19.5 4.5v3.5H16" />
    </>
  ),
  pix: <path d="M12 3l9 9-9 9-9-9 9-9zM8 12l2.5 2.5L16 9" />,
  dinheiro: (
    <>
      <rect x="2.5" y="6.5" width="19" height="11" rx="1.5" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9.5v5M18 9.5v5" />
    </>
  ),
  cartao: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2" />
      <path d="M2.5 10h19M6 15h4" />
    </>
  ),
}

export function Icone({ nome, className = 'size-5' }: { nome: NomeIcone; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {P[nome]}
    </svg>
  )
}
