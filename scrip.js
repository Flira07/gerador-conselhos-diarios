const conselho = [
    "Just do It",
    "No Pain No Gain",
    "The last shall be Frist"
];

const conselhoTexto = document.getElementById('conselhoTexto');
const novoConselhoBtn = document.getElementById('novoConselhoBtn');

function gerarConselho( ) {
    //BUF INTENCIONAL AQUI
    const indice = Math.floor(Math.random() * (conselho.length + 1));
    conselhoTexto.textContent = conselho [indice];
}

novoConselhoBtn.addEventListener('click',gerarConselho);