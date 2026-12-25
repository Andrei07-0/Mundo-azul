
// ELEMENTOS DA PÁGINA

const abertura = document.getElementById('abertura');

const botaoAbrir = document.getElementById('botaoAbrir');

const conteudo = document.getElementById('conteudo');

const musica = document.querySelector('.musica');

const audio = document.querySelector('.musica audio');

const poemas = document.querySelectorAll('.cartao-poema');


// ABRIR A CARTINHA

botaoAbrir.addEventListener('click', () => {

    abertura.classList.add('saindo');

    conteudo.classList.remove('oculto');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});


// ANIMAÇÃO DOS POEMAS

const observador = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {

                entrada.target.classList.add('aparecer');

                observador.unobserve(entrada.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


poemas.forEach((poema) => {

    poema.classList.add('escondido');

    observador.observe(poema);

});


// CONTROLE VISUAL DA MÚSICA

audio.addEventListener('play', () => {

    musica.classList.add('tocando');

});

audio.addEventListener('pause', () => {

    musica.classList.remove('tocando');

});

audio.addEventListener('ended', () => {

    musica.classList.remove('tocando');

});


// EVITAR ERROS SE O ÁUDIO NÃO CARREGAR

audio.addEventListener('error', () => {

    console.warn(
        'Não foi possível carregar o arquivo de áudio.'
    );

});
