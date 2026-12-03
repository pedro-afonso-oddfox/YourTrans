# Passo a passo do Pedro: Finanças, lojas e pacotes pagos

> Revisto a 3 de dezembro de 2026. O código está pronto: a app compila para iPhone e Android, as fichas
> e as capturas estão feitas, e os pacotes para entidades e as membresias de profissionais voltaram a
> estar ligados **no site**. Falta o que só tu podes fazer, por esta ordem.
>
> Não é aconselhamento jurídico nem contabilístico. A parte fiscal está explicada com as regras em
> vigor (confirmadas na web a 3 dez 2026), mas **marca uma conversa de 30 minutos com um contabilista
> certificado (OCC)** antes da primeira fatura, sobretudo para o código de atividade.

Tempo total: cerca de 1 dia de trabalho teu, espalhado por 2 a 3 semanas (por causa das verificações
da Apple e da Google e do teste fechado de 14 dias no Android).

---

## Parte A. Finanças e Segurança Social (dia 1, uns 45 minutos)

Isto vem primeiro porque é o que torna legal vender os pacotes e porque as lojas te vão perguntar se és
"comerciante" (trader).

### A1. Abrir atividade nas Finanças (grátis, online)

Portal das Finanças › entrar com NIF e senha › **Serviços › Atividade › Início de Atividade**.

- [ ] **Tipo:** trabalhador independente (categoria B do IRS), com o teu NIF pessoal.
- [ ] **Data de início:** o dia em que vais mandar a primeira proposta ou fatura (pode ser hoje).
- [ ] **Atividade:** o Casulo vende visibilidade num diretório/app (perfis e fichas pagas, ofertas de
  emprego), relatórios e formação. Há duas formas de o declarar, e a diferença no IRS é grande:
  - **Código CAE** (atividade "empresarial"), por exemplo portais web / serviços de informação como
    principal e formação como secundária. No regime simplificado só **35 %** do que recebes conta para
    o IRS (coeficiente 0,35) e as empresas clientes, em regra, não retêm IRS.
  - **Código da tabela do artigo 151.º do CIRS** (atividade "profissional", por exemplo um código de
    informática ou de formador). Conta **75 %** para o IRS (coeficiente 0,75) e as empresas clientes
    retêm IRS na fonte (23 %), a não ser que peças dispensa (abaixo).
  - Os códigos CAE mudaram em 2025 (CAE-Rev.4). **Escolhe-os com o contabilista**; é a decisão que
    mais pesa.
- [ ] **Volume de negócios previsto para 2026/2027:** se pões até **15 000 € por ano**, ficas no
  **regime de isenção de IVA do artigo 53.º** (não cobras IVA nem entregas declarações de IVA). É o que
  a app assume por omissão. Se passares os 15 000 € (ou 18 750 € num só ano), passas ao regime normal
  e tens de o comunicar; aí mudas `VITE_SELLER_VAT` para `normal` (passo C3).
- [ ] **Contabilidade:** regime simplificado (é o automático até 200 000 € por ano).
- [ ] **IBAN:** indica a conta onde vais receber. Recomendo uma conta só para o Casulo, para separar as
  contas pessoais (não é obrigatório, mas facilita o IRS e o contabilista).

### A2. Faturas

- [ ] Para poucas vendas por ano, usa o **Portal das Finanças › Faturas e Recibos (Recibos Verdes) ›
  Emitir**. É grátis, legal e já põe o ATCUD e o código QR. Para os pacotes anuais por transferência
  emites **fatura** quando enviam o pedido e **recibo** quando pagam (ou **fatura-recibo** se pagarem logo).
- [ ] Nas faturas, com a isenção, deve aparecer **"IVA - regime de isenção (art. 53.º)"**. O Portal põe
  isto sozinho quando escolhes o motivo de isenção.
- [ ] **Retenção de IRS:** só importa se ficares com um código do art. 151.º. Com menos de 15 000 € de
  rendimentos da categoria B por ano podes **dispensar a retenção** (art. 101.º-B do CIRS) e indicá-lo
  na fatura. Confirma com o contabilista.
- [ ] **Se ativares pagamentos com cartão (Stripe):** o recibo da Stripe **não é fatura** em Portugal.
  Continuas a emitir a fatura no Portal, ou ligas a Stripe a um programa certificado pela AT
  (InvoiceXpress, Moloni, Vendus e outros têm ligação à Stripe; são pagos). Com pouco volume, faz à mão.
- [ ] Guarda as faturas e comprovativos pelo prazo legal (10 anos é o seguro).

### A3. Segurança Social

- [ ] Não tens de fazer nada no dia: as Finanças avisam a Segurança Social. **Nos primeiros 12 meses
  de atividade estás isento** de contribuições.
- [ ] Depois disso: declaração trimestral na Segurança Social Direta (janeiro, abril, julho e outubro) e
  contribuição de **21,4 % sobre 70 % do que faturaste** em média por mês (mínimo 20 € por mês).
- [ ] Se também trabalhas por conta de outrem (contrato de trabalho) e esse salário é de pelo menos
  1 IAS (537,13 € em 2026), podes ficar isento por acumulação. Pede no site da Segurança Social Direta.

### A4. IRS

- [ ] Em abril–junho de cada ano, o IRS passa a ter o **Anexo B** (categoria B). As faturas emitidas no
  Portal já aparecem preenchidas.
- [ ] Despesas: no regime simplificado, nos coeficientes de 0,75 e 0,35 tens de justificar despesas
  (no e-Fatura, com o teu NIF) de pelo menos 15 % do que recebes, senão o fisco acrescenta a diferença.
  Pede faturas com o teu NIF de tudo o que é do Casulo (domínio, contas de developer, Render, Cloudflare,
  computador).

### A5. Morada e privacidade (importante para ti)

- Como trabalhador independente, a **morada da fatura é o teu domicílio fiscal** (a casa onde vives).
  Os clientes vão vê-la nas faturas.
- No site, a página casulo.space/termos-venda/ mostra o teu nome e NIF quando os preencheres. A morada
  **só aparece se preencheres `VITE_SELLER_ADDRESS`**. A lei do comércio eletrónico pede, em princípio,
  um endereço geográfico; uma alternativa a pôr a casa é um **apartado dos CTT** ou uma morada
  profissional. Pergunta ao contabilista o que aceita.
- O mesmo vale para as lojas (Parte B, passo B3): usa um apartado e um número de telefone que não seja
  o pessoal (por exemplo um segundo número em eSIM).

---

## Parte B. Contas das lojas (dia 1–2, depois esperar a verificação)

### B1. Apple Developer Program (99 USD por ano)

developer.apple.com/programs › **Enroll**.

- [ ] Conta **individual** com o teu Apple ID (autenticação de dois fatores ativa) e cartão. Fica pronta
  em 1–2 dias.
- Na App Store, o vendedor aparece com o teu **nome legal**. Para aparecer "Casulo" seria preciso uma
  organização (associação ou empresa) com número D-U-N-S. Não é preciso para começar.
- A Apple pode pedir que apps de saúde sejam publicadas por uma organização (diretriz 5.1.1(ix)). O
  Casulo é informação e diário, não presta cuidados de saúde, por isso deve passar como individual. Se
  a Apple pedir, a solução é a organização.
- Como a app é **grátis e não vende nada dentro dela**, não precisas do contrato "Paid Apps" nem de
  formulários fiscais na Apple.

### B2. Google Play Console (25 USD, uma vez)

play.google.com/console.

- [ ] Conta **pessoal**: verificação de identidade com o Cartão de Cidadão e confirmação num
  telemóvel Android.
- Contas pessoais novas têm de fazer um **teste fechado com pelo menos 12 pessoas durante 14 dias
  seguidos** antes de poderem publicar. A beta fechada (8 dez – 31 jan) serve para isto.
- Também não precisas de perfil de pagamentos (a app é grátis, sem compras).

### B3. Estatuto de comerciante (Lei dos Serviços Digitais da UE)

As duas lojas perguntam se és **comerciante (trader)**. Como agora vendes pacotes a entidades à volta da
app, a resposta honesta é **sim**. Isso obriga a loja a mostrar **morada, telefone e e-mail** na ficha.

- [ ] **Apple:** App Store Connect › Business › Digital Services Act. Aceita um apartado. A verificação
  pode demorar semanas (há relatos de 1 a 7 semanas em 2026), e sem ela a app não aparece na UE.
  **Faz isto logo no dia em que a conta ficar pronta.**
- [ ] **Google:** declaração obrigatória para todas as contas até **1 de fevereiro de 2027**. Na Google,
  os dados de comerciante aparecem no mundo inteiro, não só na UE.
- [ ] E-mail público: `parcerias@casulo.space` ou `suporte@casulo.space` (passo C1).
- Declarar "não comerciante" quando se vende é uma falsa declaração e pode levar à suspensão da conta.

---

## Parte C. Cloudflare, Render e GitHub (15 minutos)

- [ ] **C1. E-mails:** Cloudflare › casulo.space › Email Routing: criar `parcerias@casulo.space` (é
  para onde vêm os pedidos de pacotes) e, se quiseres, `suporte@casulo.space`. Igual ao `privacidade@`.
- [ ] **C2. Render** › casulo-comunidade › Environment › `ALLOWED_ORIGIN`: confirmar que acaba em
  `,https://localhost,capacitor://localhost`. Sem isto, a comunidade não carrega dentro das apps.
- [ ] **C3. Dados de faturação no GitHub** (depois de abrires atividade). GitHub › repositório ›
  Settings › Secrets and variables › Actions › separador **Variables** › New repository variable:

  | Nome | Valor |
  |---|---|
  | `VITE_SELLER_NAME` | o teu nome completo, igual ao das Finanças |
  | `VITE_SELLER_NIF` | o teu NIF (9 algarismos) |
  | `VITE_SELLER_VAT` | `art53` (isento) ou `normal` |
  | `VITE_SELLER_ADDRESS` | opcional: só se quiseres a morada visível nos termos de venda (ver A5) |

  Ficam ativas na próxima publicação do site (a próxima junção ao main). Sem elas, o site vende na
  mesma, mas não mostra quem fatura e os termos dizem que os dados vêm na fatura.
- [ ] **C4. (Opcional) Pagamento com cartão:** conta Stripe como **empresário em nome individual**
  (Portugal, o teu NIF, IBAN, documento de identificação). Criar uma Payment Link por pacote e pô-las
  na variável `VITE_PAYMENT_LINKS` (formato em `docs/pacotes-e-pagamentos.md`). O botão "Pagar já com
  cartão" só aparece quando os dados de faturação (C3) estiverem preenchidos.

---

## Parte D. Primeira compilação no Mac (1–2 horas)

- [ ] Instalar o **Xcode** (App Store do Mac) e o **Android Studio**.
- [ ] Na pasta do projeto: `git pull`, `npm ci`.
- [ ] Android: criar a chave de upload (`store/README.md`, "Android") e **guardá-la no gestor de
  palavras-passe**. Sem ela não há atualizações.
- [ ] iOS: no Xcode, escolher a equipa (Team) em Signing & Capabilities.
- [ ] Experimentar num telemóvel: o APK de teste do GitHub (Android) ou Xcode › Run (iPhone).

## Parte E. Criar as apps nas lojas

App Store Connect › Apps › + Nova app:
- [ ] Plataforma iOS, nome **"Casulo: apoio trans"** (ou "Casulo"), idioma principal Português
  (Portugal), Bundle ID **space.casulo.app**, SKU `casulo`.
- [ ] Acrescentar a localização English (U.S. ou U.K.).
- [ ] Colar os textos de `store/ficha-loja.md` e as capturas `app-trans/lojas/capturas/<pt|en>/iphone-*.png`.
- [ ] App Privacy, Age Rating, App Review Information: respostas em `store/questionarios.md`.
- [ ] Preço: **Grátis**. Disponibilidade: todos os países (ou começar por Portugal e Brasil).

Play Console › Criar app:
- [ ] Nome "Casulo: apoio trans", idioma Português (Portugal), App, **Grátis**.
- [ ] Ficha principal: textos de `store/ficha-loja.md`, ícone e destaque de `store/graficos/`, capturas
  `app-trans/lojas/capturas/<pt|en>/android-*.png`. Acrescentar tradução em inglês.
- [ ] Conteúdo da app: privacidade, anúncios (não), público-alvo, apps de saúde, segurança dos dados,
  classificação (respostas em `store/questionarios.md`). Em "compras na app": **não**.

## Parte F. Beta, envio e lançamento

- [ ] **Compromisso de moderação:** os termos prometem rever denúncias em 24 horas, como a Apple exige.
  Combinem entre os dois quem vê o /mod todos os dias, incluindo fins de semana.
- [ ] Gerar o pacote Android (`npm run android:aab`) e o arquivo iOS (Xcode › Product › Archive),
  como explica `store/README.md`.
- [ ] **TestFlight** (iPhone) e **Teste fechado** (Android) para a beta de 8 de dezembro, com as
  associações. Testers externos do TestFlight passam por uma revisão rápida da Apple.
- [ ] Depois de 14 dias de teste fechado com 12+ pessoas, pedir acesso à produção no Google Play
  (Play Console › Painel › "Candidatar-se à produção").
- [ ] Enviar para revisão da App Store. Se a Apple recusar, mandem-me a mensagem: costumam ser ajustes
  de texto.
- [ ] Lançamento público a 31 de março de 2027: nas duas lojas, escolher **publicação manual** depois
  de aprovada e carregar em "Publicar" nesse dia.

---

## Pacotes e membresias: onde aparecem

| Onde | O que se vê |
|---|---|
| **Site casulo.space** (navegador e app instalada pelo navegador) | Tudo: pacotes para empresas, saúde (Perfil profissional 12 €/mês ou 120 €/ano, Clínica), escolas e autarquias, formação, pedido de adesão, painel da entidade, transparência, termos de venda |
| **Apps da App Store e do Google Play** | Nada disto. Só os serviços especializados (cada pessoa paga diretamente ao profissional) e as sessões solidárias gratuitas |

Porquê: a Apple só deixa vender fora da app se a app não tiver preços, botões ou ligações para essa
compra (diretrizes 3.1.1 e 3.1.3, atualizadas a 16 out 2026; a exceção é só a loja dos EUA). Um perfil
pago de profissional visto dentro da app seria tratado como compra dentro da app (Apple cobra 15–30 %).
A Google tem a mesma regra. Com os pacotes só no site, as apps passam a revisão sem risco e não
pagas comissão. Mais em `store/pagamentos.md`.

## Custos

| | Valor |
|---|---|
| Apple Developer Program | 99 USD por ano |
| Google Play | 25 USD, uma vez |
| Abrir atividade, faturas no Portal das Finanças | 0 € |
| Segurança Social | 0 € nos primeiros 12 meses |
| Contabilista (recomendado) | uma consulta ou avença mensal, conforme o gabinete |
| Apartado dos CTT (opcional, para não mostrar a morada) | ver preço atual nos CTT |
| Stripe (opcional) | comissão por pagamento, ver stripe.com/pt/pricing |
| Tudo o resto (Capacitor, ícones, compilação no GitHub) | 0 € |
