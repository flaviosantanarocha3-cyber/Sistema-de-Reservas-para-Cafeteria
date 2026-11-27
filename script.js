

// =====================================================
// RESPONSÁVEL PELA BIBLIOTECA SWIPER
// =====================================================

const swiper = (typeof Swiper !== 'undefined' && document.querySelector('.cartoes'))
    ? new Swiper('.cartoes', {
        slidesPerView: 3,
        spaceBetween: 16,
        grabCursor: true,
        loop: true,

        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 16,
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 16,
            },
            991: {
                slidesPerView: 2,
                spaceBetween: 24,
            },
            1200: {
                slidesPerView: 3,
                spaceBetween: 32,
            },
        },
    })
    : null;

const escolhasCafes = {};
const botoesEscolha = document.querySelectorAll('.btn-escolha');

botoesEscolha.forEach((botao) => {
    botao.addEventListener('click', () => {
        const card = botao.closest('.cartao');
        const nomeCafe = card.dataset.cafe;
        const resposta = botao.dataset.resposta; // "sim" ou "nao"

        escolhasCafes[nomeCafe] = resposta;

        // Destaca apenas o botão clicado dentro do card atual
        card.querySelectorAll('.btn-escolha').forEach((btn) => {
            btn.classList.remove('selecionado');
        });
        botao.classList.add('selecionado');

        // Avança automaticamente para o próximo slide, se houver
        if (swiper && !swiper.isEnd) {
            swiper.slideNext();
        }

        console.log('Respostas atuais:', escolhasCafes);
    });
});

// =====================================================
// RESPONSÁVEL PELA BIBLIOTECA AOS
// =====================================================

if (typeof AOS !== 'undefined') {
    AOS.init({
        // Configurações globais:
        disable: false,                // Aceita: 'phone', 'tablet', 'mobile', boolean, expressão ou função
        startEvent: 'DOMContentLoaded', // Evento que dispara o início do AOS
        initClassName: 'aos-init',     // Classe aplicada após a inicialização
        animatedClassName: 'aos-animate', // Classe aplicada quando a animação acontece
        useClassNames: false,          // Se true, adiciona o valor de `data-aos` como classe no scroll
        disableMutationObserver: false, // Desativa detecção automática de novos elementos no DOM
        debounceDelay: 50,             // Atraso no redimensionamento da janela (ms)
        throttleDelay: 99,             // Atraso durante a rolagem da página (ms)

        // Propriedades das animações (podem ser sobrescritas direto no HTML):
        offset: 120,                   // Distância (em px) antes do elemento disparar a animação
        delay: 0,                      // Atraso antes de começar (de 0 a 3000, de 50 em 50ms)
        duration: 800,                 // Duração da animação (de 0 a 3000, de 50 em 50ms)
        easing: 'ease-out',            // Curva: 'linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out', 'ease-out-back', etc.
        once: false,                   // true = anima só uma vez; false = anima toda vez que rolar para cima/baixo
        mirror: false,                 // true = anima elementos ao passar por eles rolando para cima
        anchorPlacement: 'top-bottom', // Qual posição do elemento em relação à tela dispara: 'top-bottom', 'center-bottom', 'bottom-bottom', etc.
    });
}

document.addEventListener('DOMContentLoaded', () => {

    if (typeof MicroModal !== 'undefined') {
        MicroModal.init({
            disableScroll: true,
            awaitOpenAnimation: true,
            awaitCloseAnimation: true
        });
    }

    const botaoReserva = document.querySelector('[data-micromodal-trigger="modal-reserva"]');

    if (botaoReserva) {
        botaoReserva.addEventListener('click', (event) => {
            event.preventDefault();
        });
    }

});

// =====================================================
// RESPONSÁVEL POR ARMAZENAR OS DADOS DO MODAL E ENVIÁ-LOS AO BASEROW (BANCO DE DADOS)
// =====================================================

const formReserva = document.getElementById('form-reserva');

if (formReserva) {
  formReserva.onsubmit = async function (e) {
    e.preventDefault();

    try {
      const resposta = await fetch('/api/reserva', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          Nome: document.getElementById('reserva-nome').value,
          Telefone: document.getElementById('reserva-telefone').value,
          "Data Reserva": document.getElementById('reserva-data').value,
          Pessoas: document.getElementById('reserva-pessoas').value,
          Observação: document.getElementById('reserva-obs').value
        })
      });

      const resultado = await resposta.text();
      console.log(resultado);
      alert('Resposta recebida. Veja o Console (F12).');
    } catch (erro) {
      console.error(erro);
      alert('Erro de conexão.');
    }
  };
}


window.addEventListener('load', () => {

    const video = document.createElement('video');
    const divVideo = document.querySelector('.capa-video');

    if (!divVideo) return;

    console.log(video);

    // Configurações básicas
    video.src = './assets/video/video.webm';
    video.controls = false;
    video.autoplay = true;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.playbackRate = 1.1;

    // Estilos opcionais
    video.width = 800;
    video.style.maxWidth = '100%';
    video.style.display = 'block';

    video.style.opacity = 0;
    video.style.transition = 'opacity 0.5s ease';

    ['canplaythrough', 'playing'].forEach((evento) => {
        video.addEventListener(evento, () => {
            video.playbackRate = 0.8;
            video.style.opacity = 1;
        }, { once: true });
    });

    // Inserir no DOM
    divVideo.appendChild(video);

    video.play().catch(() => { });

});


document.addEventListener('DOMContentLoaded', () => {
    const framesHero = [
        'assets/img/bg/imagens-comprimidas/video_000-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_002-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_003-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_004-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_005-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_008-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_009-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_010-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_011-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_012-comprimida.webp',
        'assets/img/bg/imagens-comprimidas/video_014-comprimida.webp',
    ];

    framesHero.forEach((src) => {
        const img = new Image();
        img.src = src;
    });
});