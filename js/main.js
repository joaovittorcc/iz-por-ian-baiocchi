// Íz por Ian Baiocchi — vitrine digital (sem carrinho, sem sacola, sem checkout).
// É um menu degustação de 3 etapas: cada prato tem um botão "Reserve pelo WhatsApp"
// que abre uma conversa já preenchida citando a etapa e o prato. Nada é acumulado.

// (62) 98131-0673 — WhatsApp/telefone confirmado na pesquisa (prompt_design_stitch.md).
const WHATSAPP_NUMBER = '5562981310673';
const INSTAGRAM_URL = 'https://instagram.com/izrestaurante';
const ENDERECO_TEXTO = 'R. 1130, 25 - St. Marista, Goiânia - GO, 74180-090';
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('R. 1130, 25 - St. Marista, Goiânia - GO, 74180-090');

const WHATSAPP_ICON_SVG = '<svg aria-hidden="true" class="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>';

function reservarPeloWhatsapp(produtoId) {
    const produto = window.PRODUTOS.find((p) => p.id === produtoId);
    if (!produto) return;
    const etapa = window.ETAPAS[produto.etapa];
    const nomeEtapa = etapa ? etapa.titulo.toLowerCase() : '';
    const texto = encodeURIComponent(
        `Olá! Vim pelo site do Íz e gostaria de reservar uma mesa para o Menu Degustação. Tenho interesse especial na etapa de ${nomeEtapa} — "${produto.nome}".`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`, '_blank');
}

function abrirWhatsappGenerico(mensagem) {
    const texto = encodeURIComponent(mensagem || 'Olá! Vim pelo site do Íz e gostaria de saber mais sobre o Menu Degustação.');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`, '_blank');
}

function abrirInstagram() {
    window.open(INSTAGRAM_URL, '_blank');
}

function abrirMapa() {
    window.open(MAPS_URL, '_blank');
}

function irParaMenu() {
    const menu = document.getElementById('menu-container');
    if (menu) menu.scrollIntoView({ behavior: 'smooth' });
}

function irParaOrigem() {
    const origem = document.getElementById('origem');
    if (origem) origem.scrollIntoView({ behavior: 'smooth' });
}

function irParaReservas() {
    const reservas = document.getElementById('reservas');
    if (reservas) reservas.scrollIntoView({ behavior: 'smooth' });
}

function irParaContato() {
    const footer = document.getElementById('footer-contato');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();

    const etapaLinks = document.querySelectorAll('#etapa-nav a');
    etapaLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            etapaLinks.forEach((l) => {
                l.classList.remove('bg-primary', 'text-on-primary');
                l.classList.add('bg-surface-container-high', 'text-on-surface');
            });
            e.currentTarget.classList.remove('bg-surface-container-high', 'text-on-surface');
            e.currentTarget.classList.add('bg-primary', 'text-on-primary');
        });
    });
});

function renderMenu() {
    if (!window.PRODUTOS || !window.ETAPAS) {
        console.error('Dados do cardápio não carregados (produtos-data.js)');
        return;
    }
    const menuContainer = document.getElementById('menu-container');
    if (!menuContainer) return;
    menuContainer.innerHTML = '';

    Object.keys(window.ETAPAS).forEach((etapaKey, index) => {
        const etapa = window.ETAPAS[etapaKey];
        const produtos = window.PRODUTOS.filter((p) => p.etapa === etapaKey);
        if (produtos.length === 0) return;

        const reversed = index % 2 === 1;
        const section = document.createElement('div');
        section.id = etapaKey;
        section.className = 'scroll-mt-40 mb-24 md:mb-32';
        section.innerHTML = `
            <div class="flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-start">
                <div class="w-full md:w-1/3 md:sticky md:top-40">
                    <span class="font-label-caps text-label-caps text-secondary mb-2 block">${etapa.ato}</span>
                    <h3 class="font-headline-md text-headline-md text-primary border-b border-outline-variant/30 pb-4 mb-6">${etapa.titulo}</h3>
                    <p class="font-body-md text-body-md text-on-surface-variant">${etapa.descricao}</p>
                </div>
                <div class="w-full md:w-2/3 flex flex-col gap-12" id="${etapaKey}-grid"></div>
            </div>
        `;
        menuContainer.appendChild(section);
        const grid = section.querySelector(`#${etapaKey}-grid`);
        produtos.forEach((produto) => grid.appendChild(createCardPrato(produto)));
    });
}

function createCardPrato(produto) {
    const card = document.createElement('article');
    card.className = 'group relative bg-surface-container-lowest border border-outline-variant/20 hover:border-outline-variant/50 transition-colors';
    card.innerHTML = `
        ${produto.imagem ? `
        <div class="w-full h-64 md:h-80 bg-surface-container overflow-hidden">
            <img class="w-full h-full object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500" src="${produto.imagem}" alt="${produto.nome} — prato de exemplo do Menu Degustação do Íz">
        </div>` : ''}
        <div class="p-8 md:p-10">
            <div class="flex justify-between items-baseline gap-3 mb-4">
                <h4 class="font-headline-sm text-headline-sm text-primary">${produto.nome}</h4>
                ${produto.exemplo ? '<span class="shrink-0 font-label-caps text-label-caps text-on-surface-variant opacity-70 whitespace-nowrap">Exemplo</span>' : ''}
            </div>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6">${produto.descricao}</p>
            <button onclick="reservarPeloWhatsapp('${produto.id}')" class="inline-flex items-center justify-center gap-2 bg-primary hover:bg-on-surface-variant text-on-primary font-label-caps text-label-caps uppercase px-6 py-3 transition-colors">
                ${WHATSAPP_ICON_SVG}
                Reserve pelo WhatsApp
            </button>
        </div>
    `;
    return card;
}
