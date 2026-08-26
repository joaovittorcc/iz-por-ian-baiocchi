# Íz por Ian Baiocchi — Cardápio Digital (Vitrine)

Site demo de vitrine digital para pitch. Construído a partir de export do Google Stitch, com dados reais confirmados via pesquisa (`prompt_design_stitch.md`). O Íz **não é restaurante à la carte**: é uma casa de alta gastronomia autoral com **menu degustação de 3 etapas** (entrada, principal, sobremesa). Por isso não existe carrinho, sacola, cupom ou cálculo de frete — cada prato do menu tem um botão **"Reserve pelo WhatsApp"** que abre uma conversa já preenchida citando a etapa e o prato.

## Cardápio Demonstrativo

Todos os pratos estão marcados com `exemplo: true` em `js/produtos-data.js`, com `preco: null` em todos os itens, e o site mostra um aviso fixo no topo: "CARDÁPIO DEMONSTRATIVO". O menu real de 3 etapas do Íz ainda não foi cadastrado — os 5 pratos aqui (Crudo de Vieiras, Tartar de Caju, Pirarucu Confitado, Magret de Pato, Texturas de Chocolate e Cumaru) vêm do export do Stitch (tela desktop `o_menu_degusta_o/code.html`), com fotos geradas por IA (hotlink `lh3.googleusercontent.com/aida-public/...`, mesmo padrão dos outros projetos deste lote).

## Dados reais confirmados

- Nome: Íz (assinado pelo chef Ian Baiocchi)
- Endereço: R. 1130, 25 - St. Marista, Goiânia - GO, 74180-090
- Telefone / WhatsApp: (62) 98131-0673 → usado em `wa.me/5562981310673` em todos os botões
- Instagram: [@izrestaurante](https://instagram.com/izrestaurante) — 129,7 mil seguidores (maior do lote)
- Google: 4,7 estrelas, 1,7 mil avaliações
- Formato: menu degustação de 3 etapas, cozinha brasileira de leve inspiração ibérico-italiana (confirmado na bio do Instagram)
- Faixa de preço: **+R$200** — sinal de posicionamento do Google (não é o preço literal de um prato). Usado no site só como texto de contexto na seção do Menu ("Investimento a partir de R$200 por pessoa — valores sob consulta"), nunca anexado a um item específico.

**Não confirmados — não usados no site:** horário de funcionamento, e-mail de contato, cardápio real de pratos, preço exato do menu degustação, harmonização de vinhos. Sempre que o export do Stitch inventou algum desses dados, foi removido ou trocado por "consulte pelo WhatsApp" (ver seção abaixo).

## O que o export do Stitch trouxe errado (e foi corrigido)

O export tinha 5 telas (desktop + mobile): Home/Experiência, Menu Degustação, A Origem (chef/conceito) e Reservas. Praticamente todo o texto e os dados de contato eram fabricados pela IA e **divergiam entre si de tela para tela** — sinal claro de que nada ali era real:

- **Endereço fabricado, e diferente em cada tela**: o export usou três endereços fictícios distintos — um na tela "A Origem" e "Menu Degustação" (Rua 1129, 146, CEP 74175-140), outro no rodapé de "A Experiência" (mesma rua, CEP 74310-060) e um terceiro na tela "Reservas" mobile (R. 1129, 146, CEP 74063-020). Nenhum bate com o endereço real (R. 1130, 25 - St. Marista, Goiânia - GO, 74180-090). O site final usa só o endereço confirmado pela pesquisa, em todas as seções.
- **Telefone fabricado**: um número de linha fixa aparecia na tela de Reservas — não é o WhatsApp real (62) 98131-0673 confirmado na pesquisa. Trocado em todos os lugares.
- **E-mail inventado**: um endereço de e-mail "contato@..." aparecia na tela de Reservas, sem nenhuma confirmação de que existe. Removido.
- **Preço de menu fabricado**: a tela "Menu Degustação" trazia um valor por pessoa e uma harmonização de vinhos opcional — números inventados pela IA, incompatíveis com a instrução do próprio prompt de design ("não gere prato específico com preço real"). Removidos; o site usa só a faixa "+R$200" da ficha de pesquisa, como contexto, nunca como preço fechado.
- **Horário de funcionamento fabricado**: a tela de Reservas tinha uma tabela completa de dias e horários — nenhum desses horários foi confirmado na pesquisa. Substituído por "Consulte horários e disponibilidade pelo WhatsApp".
- **Formulário de reserva sem função real**: a tela de Reservas era um formulário completo (data, número de convidados, horário, nome, e-mail, telefone, botão de confirmar do tipo `submit`) sem nenhum backend por trás — um botão que não levaria a lugar nenhum. Substituído por um bloco de reserva via WhatsApp (mesmo padrão do resto do site: sem checkout, sem formulário que não funciona).
- **Mapa fabricado com nome de outro negócio**: o card de mapa da tela de Reservas era uma imagem estática gerada por IA que trazia um pin com o nome de um restaurante japonês diferente do Íz, cravado dentro da própria imagem — sinal claro de imagem genérica sem relação real com o endereço. Essa imagem foi descartada por completo; o "Ver no mapa" do site final abre uma busca real do Google Maps para o endereço confirmado.
- **Ícone de sacola/carrinho no header mobile**: as telas mobile de Menu, Origem e Experiência tinham um ícone de sacola de compras ao lado do menu hambúrguer no topo — resquício de um padrão de e-commerce que não faz sentido numa vitrine de reserva. Removido.
- **Conteúdo em inglês**: apesar do prompt de design pedir explicitamente "Idioma: português do Brasil", as telas desktop de Origem e Reservas vieram inteiramente em inglês. Todo o texto do site final foi (re)escrito em português.
- **Sobreposição de UI estranha numa foto de prato**: no screenshot da tela mobile do Menu Degustação, o card do "Tartar de Caju" mostra uma barra de navegação e um botão sobrepostos por cima da foto do prato (parece um artefato de captura da própria ferramenta Stitch, não algo salvo no `<img src>`). Para não correr risco, as fotos dos pratos usadas no site final vêm todas da tela **desktop** (`o_menu_degusta_o/code.html`), que renderiza limpo — mesma lógica adotada no projeto irmão (Boteco Posto 15) quando telas divergiam.
- **Rótulos do menu inconsistentes com o formato real**: a tela mobile "A Experiência" mostrava tags do tipo "5 tempos" e "à la carte" no teaser do menu — contradizem o formato real confirmado (3 etapas, sem à la carte). Ignoradas; o site segue só a estrutura de 3 etapas confirmada.
- **Citação inventada atribuída ao chef**: a tela desktop do Menu Degustação trazia uma frase entre aspas atribuída diretamente ao chef, que ele nunca disse — é texto gerado pela IA. Removida a atribuição direta; o site não põe palavras na boca do chef real.
- **Retrato do chef é imagem de IA, não foto real**: a foto usada na seção "A Origem" (still em preto e branco de um chef em cozinha) é uma imagem ilustrativa gerada por IA do próprio Stitch — **não é uma foto real de Ian Baiocchi**. O `alt` da imagem no site deixa isso explícito, e o mesmo vale para as fotos de pratos, ambiente e ingredientes: todas são placeholders de demonstração, sinalizadas como tal, a trocar por fotografia real antes de qualquer lançamento de verdade.
- **Links mortos no rodapé/nav**: links de redes sociais não confirmadas e o próprio nome da marca no nav apontavam para `href="#"` sem função. Os links não confirmados foram removidos (não fazem parte dos dados confirmados nem do pitch); o link da marca no nav agora rola pro topo da página; WhatsApp, Instagram e endereço no rodapé e nas seções de Reservas apontam para links reais e funcionais.
- **Botão de reserva sem link**: em todas as telas era um botão decorativo. Trocado por "Reservar pelo WhatsApp", que abre `wa.me` de verdade.

## Estrutura da página

Página única (`index.html`), com o mesmo conteúdo em qualquer largura de tela (responsivo via classes do Tailwind, não duas versões de texto separadas):

1. **Header/Home** — nav fixo, hero com foto de prato (ilustrativa), selos com dados reais (bairro, nota do Google, seguidores do Instagram), CTA de reserva.
2. **O Menu** — as 3 etapas do degustação (Entradas / Prato Principal / Sobremesa), com navegação por âncora entre etapas e cards renderizados a partir de `window.PRODUTOS`.
3. **Origem/Chef** — conceito do chef Ian Baiocchi, os 3 pilares da cozinha (Cerrado / Ibérico / Italiano) e uma nota sobre o ambiente.
4. **Reservas** — bloco de reserva via WhatsApp + card de contato (endereço com link pro Google Maps, telefone, Instagram, horário "consulte pelo WhatsApp").
5. **Rodapé** — marca, WhatsApp, Instagram, endereço, copyright.

## Rodando localmente

```bash
npm install
npm run dev
```

Sobe o Tailwind em modo watch + live-server na porta **4113**.

Para gerar o CSS de produção sem subir servidor:

```bash
npm run build:css
```

## Teste ao vivo (confirmado)

`npm install` e `npm run build:css` rodaram limpos (CSS real gerado por `tailwindcss`, ~17KB minificado). Servidor local testado na porta 4113 via navegador:

- `dist/output.css`, `js/produtos-data.js` e `js/main.js` carregam com `200 OK`; nenhum erro no console.
- Os 5 pratos do menu degustação e as 3 etapas renderizam corretamente a partir de `window.PRODUTOS`/`window.ETAPAS`.
- As 11 imagens da página (hero, 5 pratos, retrato do chef, 3 pilares, ambiente) carregam sem quebrar.
- Botões de WhatsApp testados via JS: geram `https://wa.me/5562981310673?text=...` com a etapa e o nome do prato certos; botão de Instagram e "Ver no mapa" também verificados.
- Nenhum termo de carrinho/sacola/cupom/frete/checkout encontrado na página.
- `<meta name="robots" content="noindex, nofollow">` confirmado no `<head>`.
- Nenhum link `href="#"` restante (o único encontrado — o nome da marca no nav — foi corrigido pra rolar ao topo).
- Testado em viewport mobile (375px): sem scroll horizontal, botão flutuante de WhatsApp visível e clicável dentro da tela.

## Pendências que dependem do cliente

- **Cardápio real das 3 etapas**: nomes, descrições e fotos reais dos pratos que entram no menu degustação (os 5 daqui são só exemplos ilustrativos).
- **Fotografia real**: todas as imagens do site (pratos, retrato do chef, ambiente, ingredientes) são geradas por IA pelo Stitch — precisam ser trocadas por fotos reais do Íz antes de qualquer lançamento de verdade.
- **Horário de funcionamento**: não foi encontrado na pesquisa; hoje o site só diz "consulte pelo WhatsApp".
- **Confirmar WhatsApp**: o número (62) 98131-0673 veio da ficha de pesquisa como "Telefone" — vale confirmar com o cliente que esse mesmo número recebe mensagens de WhatsApp antes de divulgar o link.
- **Valor do menu degustação**: "+R$200" é só o sinal de faixa de preço do Google, não o valor exato cobrado por pessoa — o texto no site já deixa isso como "a partir de... sob consulta", mas o valor real (e se inclui harmonização) precisa vir do cliente.
