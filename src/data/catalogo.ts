/**
 * ─────────────────────────────────────────────────────────────
 *  DADOS DO CATÁLOGO — edite aqui valores, textos e contatos.
 * ─────────────────────────────────────────────────────────────
 */
import megaFox from '../assets/fotos/cilios-01-mega-fox.webp'
import fox from '../assets/fotos/cilios-02-fox.webp'
import mega5d from '../assets/fotos/cilios-03-mega-5d-capping.webp'
import marrom3d from '../assets/fotos/cilios-04-3d-marrom.webp'
import egipcio from '../assets/fotos/cilios-05-egipcio-5d.webp'
import shine from '../assets/fotos/cilios-06-shine-6d.webp'
import brasileiroY from '../assets/fotos/cilios-07-volume-brasileiro-y.webp'
import powerfull from '../assets/fotos/cilios-08-powerfull-8d.webp'
import izabelly from '../assets/fotos/izabelly.webp'
import izabellyApostila from '../assets/fotos/izabelly-apostila.webp'
import espaco from '../assets/fotos/espaco.webp'

export const CONTATO = {
  /**
   * Número do WhatsApp com DDI + DDD, só dígitos. Ex.: '5515999999999'.
   * Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem pronta
   * para a cliente escolher o contato.
   */
  whatsapp: '5515997202870',
  endereco: 'Rua José Gori, nº 86 — Rio Acima',
  cidade: 'Votorantim – SP',
  busca: 'Rua José Gori, 86 - Rio Acima, Votorantim - SP',
}

export const FOTOS = { izabelly, izabellyApostila, espaco, capa: shine }

export type Foto = { src: string; alt: string }

export type ServicoSobrancelha = {
  id: string
  nome: string
  descricao: string
  preco: number
}

export type ServicoCilios = {
  id: string
  nome: string
  descricao: string
  aplicacao: number
  manutencao: number
  foto: Foto
}

export const SOBRANCELHAS: ServicoSobrancelha[] = [
  {
    id: 'designer-natural',
    nome: 'Designer Natural',
    descricao:
      'Design feito a partir do formato natural das suas sobrancelhas, respeitando a simetria e as proporções do rosto.',
    preco: 20,
  },
  {
    id: 'designer-henna',
    nome: 'Designer com Henna',
    descricao:
      'Design completo com aplicação de henna, que preenche falhas e realça o desenho dos fios.',
    preco: 35,
  },
]

/** Ordem exata do catálogo. Fotos associadas pelas legendas enviadas no WhatsApp. */
export const CILIOS: ServicoCilios[] = [
  {
    id: 'mega-fox',
    nome: 'Mega Fox',
    descricao:
      'Volume intenso com alongamento no canto externo, que levanta e desenha o olhar no efeito raposa.',
    aplicacao: 120,
    manutencao: 85,
    foto: { src: megaFox, alt: 'Extensão de cílios Mega Fox' },
  },
  {
    id: 'fox',
    nome: 'Fox',
    descricao:
      'O olhar alongado e levantado do efeito raposa, em uma versão mais leve para o dia a dia.',
    aplicacao: 115,
    manutencao: 80,
    foto: { src: fox, alt: 'Extensão de cílios Fox' },
  },
  {
    id: 'mega-5d-capping',
    nome: 'Mega 5D Capping',
    descricao:
      'Fans 5D bem preenchidos com acabamento capping, que forma uma linha densa na base dos cílios, com efeito de delineado.',
    aplicacao: 130,
    manutencao: 85,
    foto: { src: mega5d, alt: 'Extensão de cílios Mega 5D Capping' },
  },
  {
    id: '3d-marrom',
    nome: '3D Marrom',
    descricao:
      'Fios em tom marrom, em fans 3D, para um resultado suave e natural, que combina com cabelos e sobrancelhas mais claros.',
    aplicacao: 100,
    manutencao: 75,
    foto: { src: marrom3d, alt: 'Extensão de cílios 3D Marrom' },
  },
  {
    id: 'egipcio-5d',
    nome: 'Egípcio 5D',
    descricao:
      'Volume 5D com fios de efeito egípcio, para um olhar definido, alongado e marcante.',
    aplicacao: 100,
    manutencao: 75,
    foto: { src: egipcio, alt: 'Extensão de cílios Egípcio 5D' },
  },
  {
    id: 'shine-6d',
    nome: 'Shine 6D',
    descricao:
      'Volume 6D com fios que dão brilho e preenchimento, para um olhar iluminado e sofisticado.',
    aplicacao: 110,
    manutencao: 80,
    foto: { src: shine, alt: 'Extensão de cílios Shine 6D' },
  },
  {
    id: 'volume-brasileiro-y',
    nome: 'Volume Brasileiro Y',
    descricao:
      'Fios em formato Y, que se abrem em duas pontas e criam um volume leve, texturizado e natural.',
    aplicacao: 95,
    manutencao: 75,
    foto: { src: brasileiroY, alt: 'Extensão de cílios Volume Brasileiro Y' },
  },
  {
    id: 'powerfull-8d',
    nome: 'Powerfull 8D',
    descricao:
      'O volume mais intenso do catálogo: fans de 8 fios para um resultado denso e impactante.',
    aplicacao: 115,
    manutencao: 85,
    foto: { src: powerfull, alt: 'Extensão de cílios Powerfull 8D' },
  },
]

export type Regra = { titulo: string; texto: string; icone: IconeRegra }
export type IconeRegra = 'relogio' | 'ampulheta' | 'calendario' | 'carteira' | 'olho' | 'mao' | 'ciclo'

export const REGRAS: Regra[] = [
  { icone: 'relogio', titulo: 'Pontualidade', texto: 'Chegue no horário combinado. Cada atendimento é preparado para você.' },
  { icone: 'ampulheta', titulo: 'Atrasos', texto: 'Atrasos superiores a 10 minutos poderão resultar no cancelamento do horário.' },
  { icone: 'calendario', titulo: 'Cancelamento', texto: 'Cancelamentos devem ser avisados com 24 horas de antecedência.' },
  { icone: 'carteira', titulo: 'Pagamento', texto: 'Aceitamos Pix, dinheiro ou cartão.' },
  { icone: 'olho', titulo: 'Preparo', texto: 'Compareça com os cílios limpos e sem maquiagem.' },
  { icone: 'mao', titulo: 'Manutenção de outra profissional', texto: 'Não realizamos manutenção de trabalho feito por outra profissional.' },
  { icone: 'ciclo', titulo: 'Prazos de manutenção', texto: 'Respeite os prazos de manutenção, de 15 a 21 dias.' },
]

/**
 * CERTIFICADOS — adicione as fotos em src/assets/certificados/ e liste aqui.
 * A página "Certificações" aparece automaticamente quando houver ao menos um item.
 * Exemplo:
 *   import cert1 from '../assets/certificados/curso-volume-russo.webp'
 *   { src: cert1, curso: 'Volume Russo', instituicao: 'Nome da escola', ano: '2024' }
 */
export type Certificado = { src: string; curso: string; instituicao?: string; ano?: string }
export const CERTIFICADOS: Certificado[] = []
