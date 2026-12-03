# Pagamentos e regras das lojas

A primeira versão nas lojas é **grátis, sem compras dentro da app**. Isto simplifica a revisão e não obriga
a dar 15–30 % à Apple e à Google. Os pacotes pagos que estão a ser criados encaixam assim:

| O que se vende | Quem paga | Onde se paga | Regra |
|---|---|---|---|
| Pacotes para entidades (perfil, rótulo Parceira, emprego, relatórios) | Empresas e associações | No site casulo.space ou por fatura, **fora da app** | Serviços entre empresas, comprados fora da app: permitido. A app nativa não pode ter botão de compra, preços nem ligação para pagar |
| Sessões 1:1 em tempo real com profissionais | Utilizadores | Fora da app (ex.: ligação de pagamento do profissional) | Apple 3.1.3(d) "serviços pessoa a pessoa": permitido sem compra na app. Google: serviços prestados fora da app, permitido |
| Conteúdo ou funções digitais desbloqueados na app (ex.: guia premium, relatórios para a própria pessoa) | Utilizadores | **Tem de ser compra dentro da app** (Apple In-App Purchase, Google Play Billing) | Apple 3.1.1 e política de pagamentos do Google Play |
| Donativos | Utilizadores | Fora da app, sem ligação na app nativa (exceto se o Casulo for associação sem fins lucrativos aprovada pela Apple) | Apple 3.2.1(vi) |

## O que está feito no código (3 dez 2026)

- `PARTNER_PLANS_ON = true` em `src/lib/features.ts`: pacotes e membresias ligados.
- `PARTNER_PLANS_HERE` (= ligados e não nativo): na app das lojas não existem as rotas `/entidades`,
  `/entidades/painel` e `/transparencia`, nem nenhuma ligação para elas. Nem o endereço do site aparece
  como convite para comprar. Os serviços especializados (`/servicos`) ficam, porque são serviços pessoa
  a pessoa pagos diretamente ao profissional (Apple 3.1.3(d) e (e)).
- O painel da entidade e o perfil pago do profissional editam-se só no site. Mostrar na app um
  "desbloqueio" comprado no site seria contra a 3.1.1 (chaves para desbloquear funções), por isso não há.

## Porque não vender dentro das apps

Regras confirmadas a 3 dez 2026 (Apple: diretrizes atualizadas a 16 out 2026; Google: política de pagamentos):

- **Apple 3.1.1(a):** fora da loja dos EUA, a app e a ficha não podem ter botões, ligações externas ou
  outros apelos que levem a comprar por outro meio que não a compra na app.
- **Apple 3.1.3(c), serviços empresariais:** só cobre apps vendidas a organizações para os seus
  funcionários ou alunos. Não é o caso do Casulo (app de consumo grátis).
- **Apple 3.1.3(e), bens e serviços fora da app:** serviços prestados fora da app (formação presencial,
  sessões 1:1) pagam-se fora, sem compra na app.
- **Google:** compras que só se usam fora da app não precisam da faturação do Google Play, mas a app
  não pode encaminhar para outro meio de pagamento.

Conclusão: vender os pacotes **só no site**, e manter as apps limpas de preços e ligações de compra.
Se um dia quiserem vender dentro das apps, o perfil profissional mensal teria de ser compra na app
(Apple e Google ficam com 15 % no primeiro escalão de pequenos developers).

## Se um dia houver compras dentro da app

1. Contrato "Paid Apps" no App Store Connect e perfil de pagamentos no Google Play (dados bancários e fiscais).
2. Plugin de compras (por exemplo RevenueCat ou `@capgo/native-purchases`) e produtos criados nas duas lojas.
3. Rever a ficha (o "Grátis" passa a "Grátis com compras na app") e os questionários de privacidade (dados de compras).
4. Na UE, a Apple e a Google permitem pagamentos alternativos com taxas reduzidas (DMA). Vale a pena ver no momento, porque estas regras mudam com frequência.
