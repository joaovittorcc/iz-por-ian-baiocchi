/**
 * CARDÁPIO - Íz por Ian Baiocchi
 *
 * O Íz não tem cardápio à la carte: é um MENU DEGUSTAÇÃO DE 3 ETAPAS (confirmado
 * na bio do Instagram @izrestaurante). Por isso os dados não são organizados por
 * categoria de produto (tipo "Petiscos/Bebidas"), e sim por ETAPA do menu.
 *
 * FORMATO DE CADA ETAPA (window.ETAPAS):
 * { titulo, ato (rótulo "Primeiro/Segundo Ato" etc.), descricao }
 *
 * FORMATO DE CADA PRATO (window.PRODUTOS):
 * {
 *   id, etapa (entradas|principal|sobremesa), nome, descricao,
 *   preco: null              // NUNCA um valor real — ver nota abaixo
 *   imagem: "https://..." ou null,
 *   exemplo: true            // true = prato de demonstração, não é o cardápio real
 * }
 *
 * IMPORTANTE SOBRE OS DADOS:
 * - Todos os pratos abaixo são EXEMPLOS (exemplo: true). O cardápio real de 3 etapas
 *   do Íz (entrada / principal / sobremesa) ainda não foi cadastrado — os nomes,
 *   descrições e fotos aqui servem só para mostrar como a estrutura funcionaria.
 * - "preco" é sempre null. A ficha de pesquisa confirma que a faixa de preço do Íz é
 *   "+R$200" (sinal de posicionamento do Google, não um valor exato de menu) — esse
 *   número NUNCA vira preço de prato. Ele aparece só como texto de contexto na seção
 *   do menu (ex: "a partir de R$200 por pessoa, sob consulta"), nunca anexado a um
 *   item específico.
 * - As fotos usadas são as do export do Stitch para a tela desktop
 *   (o_menu_degusta_o/code.html) — geradas por IA (hotlink lh3.googleusercontent.com,
 *   mesmo padrão de outros projetos deste lote). A versão mobile do export
 *   (o_menu_degusta_o_mobile) tinha uma renderização com sobreposição de UI estranha
 *   dentro do card "Tartar de Caju" (parece um artefato de captura da própria
 *   ferramenta Stitch) e um ícone de sacola/carrinho no header — por isso a tela
 *   desktop foi usada como fonte das imagens, e o ícone de carrinho foi descartado
 *   (isto é uma vitrine, não tem carrinho).
 * - A etapa "Sobremesa" ficou com 1 prato só porque foi o único que o export
 *   desenhou com foto real para essa etapa — não forçamos um segundo item inventado.
 */

window.ETAPAS = {
    'entradas': {
        titulo: 'Entradas',
        ato: 'Primeiro Ato',
        descricao: 'Leveza e frescor para preparar o paladar — brotos locais e frutos do mar frescos.'
    },
    'principal': {
        titulo: 'Prato Principal',
        ato: 'Segundo Ato',
        descricao: 'O ápice da experiência: cocções lentas e o encontro entre a técnica ibero-italiana e a alma brasileira.'
    },
    'sobremesa': {
        titulo: 'Sobremesa',
        ato: 'Ato Final',
        descricao: 'O desfecho doce, com texturas contrastantes e ingredientes brasileiros em primeiro plano.'
    }
};

window.PRODUTOS = [
    {
        id: 'crudo-de-vieiras',
        etapa: 'entradas',
        nome: 'Crudo de Vieiras',
        descricao: 'Vieiras frescas marinadas em cítricos da estação, emulsão de azeite defumado, ovas de truta e crocante de tapioca negra.',
        preco: null,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCfuJ1nwMj6XfwN4N0Ytf2YcIvQti2H35peZEDpKl9dbv4GdfaaEPt75GYPM-1wrkCHmB5bHpDAUM5S47tmHycwyg9NmNfBPcjNQHlsMwyHrICU24mJiY2-Cu2woOkQ3V4uprLq20BFePm-4WwlkvuPmFCw0AXA-iq-kvpBzMMCMk-PbKEjANpcJdY__hBKS9GLZnXcoU4drUT46qtjz-VgsQ7G4IaLvGLe1DAPp6vh_Xw8DXuZTnx9Bg',
        exemplo: true
    },
    {
        id: 'tartar-de-caju',
        etapa: 'entradas',
        nome: 'Tartar de Caju',
        descricao: 'Caju fresco texturizado, castanha-do-pará tostada, pimenta biquinho e emulsão de coentro. Uma abordagem vegetal intensa.',
        preco: null,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXICrbX51PTUo0SWGa_nkL8ZkMPvTXp-bRfMIiCd9SpdCJc2SVz09_92eVLMnX6nXXqPwZ9it1p20D6PbJY7pkAIxMSyqrjycWjlKOHU8gAFDMDJSywIkBJr3Ebzwi_pKQLcHpqesRd2jAE05O6GC_BJ6--L4qHE7cyH-aXxmUAmcj2qxS9Pv1twZDWkq8B3aXPvqWdkRekBI_9lZ6cGRgS2XLgwJBLwZ21K1fb6QqDEIHhQbLL-LFRg',
        exemplo: true
    },
    {
        id: 'pirarucu-confitado',
        etapa: 'principal',
        nome: 'Pirarucu Confitado',
        descricao: 'Lombo de pirarucu confitado em manteiga de garrafa, purê de banana-da-terra defumada, farofa de aviú e jus de tucupi negro.',
        preco: null,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWsOsvdZoV_xPPLcfeiNh5ETJgH2RG_Dh-ogwMInh-Frv2KquOhOWDZeleFn2EYtSUdqwOtil30lk9XPkiOlhgNfAd3XS-1314VF-tOZQe9TM0FFrJR8QpMJMnXgNwaIyairi-oMHp1sdCvd-hvm4BGdX3qiM2KG3jPNO1ViphL2-CtF0LDJF6AZYVQKFvFxbGmkSZY0W-ytcCA4ZJcCc0thgzdk4l4wjDVS7ZO1c1G2gxDqQPY90u5g',
        exemplo: true
    },
    {
        id: 'magret-de-pato',
        etapa: 'principal',
        nome: 'Magret de Pato',
        descricao: 'Peito de pato grelhado ao ponto rosé, demi-glace de jabuticaba, mousseline de raízes brasileiras e crocante de couve.',
        preco: null,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc46iByA8AuKByXS-5aOb3KznvSKcPgKG6-r5SVoHO7Si0fnnhnq4wOLGaa1XRGqmGLVd0B5HcnKUqg37ZGLVaRVGCkfgk8xdO2fabOUD1W2LFtO_EODZ12DTwW2MI3TnVo5q1o57Ot9MXEgJO6fuACwqpejCqfQkjjqy8upruuu0CAxBdLEddxisPDHOqoZ9033vbgPzM_cf2TPPRWerRGwCw_aHM-YUM9QMyQhYMsqn3ItyGRiFzXw',
        exemplo: true
    },
    {
        id: 'texturas-de-chocolate-e-cumaru',
        etapa: 'sobremesa',
        nome: 'Texturas de Chocolate e Cumaru',
        descricao: 'Ganache intensa de chocolate amazônico 70%, sorvete de cumaru, tuile de cacau e praliné de castanhas brasileiras.',
        preco: null,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo5sh5GnqrIgKYRWeYaXWTg64vgEWliWXgWgCH5vf5M8SjnQLjrTz72O1Rzds_sMU4M9jLPp94SbGgwPZzTqbkIlkVZ3pUatgvTLLmv-no31D1PQwkqdHdcsGW6eBqKXaIckwNzhiBWJm-L2WRy_PpsZthRXeNzCSKekPAA51ZFOT03J0CN7SkmtHMkQsKvqlrTB1j2T0ziRgNi5oVerHHIrerG7Fpvr2_iiYSDB1-HXPAE4jzKgFUfg',
        exemplo: true
    }
];
