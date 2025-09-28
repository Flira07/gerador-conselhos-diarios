const conselho = [
    "Just do It.",
    "No Pain No Gain.",
    "The Last Shall Be Frist.",
    "Advice Comforts But example DRAGS!",
    "Becoming is Better Than Being.",
];

const conselhoTexto = document.getElementById('conselhoTexto');
const novoConselhoBtn = document.getElementById('novoConselhoBtn');

    function gerarConselho ( ) {
        const indice = Math.floor(Math.random() * (conselho.length +1));
        conselhoTexto.textContent = conselho [indice];
    }

    novoConselhoBtn.addEventListener('click', gerarConselho);