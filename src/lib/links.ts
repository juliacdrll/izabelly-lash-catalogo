import { CONTATO } from '../data/catalogo'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const formatarPreco = (valor: number) => brl.format(valor)

export function linkWhatsApp(mensagem: string) {
  const texto = encodeURIComponent(mensagem)
  const numero = CONTATO.whatsapp.replace(/\D/g, '')
  return numero ? `https://wa.me/${numero}?text=${texto}` : `https://wa.me/?text=${texto}`
}

export const mensagemServico = (nome: string) =>
  `Olá, Izabelly! Vim pelo catálogo e gostaria de agendar o procedimento *${nome}*.`

export const mensagemGeral = 'Olá, Izabelly! Vim pelo catálogo e gostaria de agendar um horário.'

const q = encodeURIComponent(CONTATO.busca)
export const MAPS = {
  abrir: `https://www.google.com/maps/search/?api=1&query=${q}`,
  rota: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  embed: `https://www.google.com/maps?q=${q}&z=16&output=embed`,
}
