// Interruptores de partes da app (o código fica sempre, para as ligar ou desligar).
import { isNative } from './native'

/**
 * Pacotes pagos para entidades e membresias de profissionais (preços, pedidos de adesão, painel,
 * serviços especializados e sessões solidárias).
 * Desligados a 20 nov 2026 (sem entidade fiscal); religados a 3 dez 2026, faturados com o NIF
 * pessoal do Pedro como trabalhador independente (dados em src/data/seller.ts, preenchidos por
 * variáveis no GitHub). Com false, /entidades, /entidades/painel, /transparencia e /servicos
 * desaparecem e nenhuma ligação aponta para elas. O Selo Casulo (grátis) fica sempre ligado.
 */
export const PARTNER_PLANS_ON = true

/**
 * Onde se vendem os pacotes: só no site (casulo.space). Nas apps da App Store e do Google Play
 * não aparecem preços, pedidos de adesão, painel nem ligações para pagar: a Apple (3.1.1, 3.1.3)
 * e a Google (política de pagamentos) só permitem vender fora da app se a app não mostrar nem
 * encaminhar para essa compra. Quem usa a app continua a ver os serviços especializados, que se
 * pagam diretamente a cada profissional (serviços pessoa a pessoa, permitidos fora da app).
 */
export const PARTNER_PLANS_HERE = PARTNER_PLANS_ON && !isNative()
