// Quem vende os pacotes e passa as faturas. Desde 3 dez 2026: o Pedro, a título pessoal, como
// trabalhador independente (atividade aberta nas Finanças com o NIF dele).
// Os dados NÃO estão no código: vêm de variáveis do GitHub (Settings › Secrets and variables ›
// Actions › Variables), lidas no build. Nada é inventado: sem elas, a app não mostra quem fatura
// e a página casulo.space/termos-venda/ diz que os dados vêm na fatura.
// Ver docs/pacotes-e-pagamentos.md, secção "Faturar com o teu NIF".
const env = import.meta.env as Record<string, string | undefined>
const clean = (v?: string) => (v ?? '').trim()

export type VatRegime = 'art53' | 'normal'

export const seller = {
  /** Nome completo, igual ao das Finanças (VITE_SELLER_NAME). */
  name: clean(env.VITE_SELLER_NAME),
  /** NIF de 9 algarismos (VITE_SELLER_NIF). */
  nif: clean(env.VITE_SELLER_NIF).replace(/\s/g, ''),
  /** Morada que aparece na fatura: o domicílio fiscal (VITE_SELLER_ADDRESS). */
  address: clean(env.VITE_SELLER_ADDRESS),
  /** "art53" (isenção, até 15 000 € por ano) ou "normal" (com IVA) (VITE_SELLER_VAT). */
  vat: (clean(env.VITE_SELLER_VAT) === 'normal' ? 'normal' : 'art53') as VatRegime,
}

/** NIF português válido (algarismo de controlo, módulo 11). */
export function validNif(nif: string): boolean {
  if (!/^[1-9]\d{8}$/.test(nif)) return false
  const sum = [...nif.slice(0, 8)].reduce((s, d, i) => s + Number(d) * (9 - i), 0)
  const check = 11 - (sum % 11)
  return (check >= 10 ? 0 : check) === Number(nif[8])
}

/** Os dados de faturação estão preenchidos (nome e NIF válido). */
export const sellerReady = seller.name.length > 2 && validNif(seller.nif)

/** Página pública com os termos de venda (gerada no build por scripts/paginas-legais.mjs). */
export const SALES_TERMS_PATH = '/termos-venda/'
