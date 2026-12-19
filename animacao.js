/* =================================
ANIMAÇÃO DE ENTRADA
================================= */

const perfil = document.querySelector(".perfil");
const conteudo = document.querySelector(".apresentacao-conteudo");

function animarEntrada(elemento, atraso) {
elemento.style.opacity = "0";
elemento.style.transform = "translateY(25px)";
elemento.style.transition = "opacity 0.8s ease, transform 0.8s ease";
setTimeout(() => {
    elemento.style.opacity = "1";
    elemento.style.transform = "translateY(0)";
}, atraso);

}
animarEntrada(perfil, 200);
animarEntrada(conteudo, 500);

/* =================================
EFEITO DE DIGITAÇÃO DO NOME
================================= */

const nome = document.querySelector(".perfil h1");

const textoNome = "Fabio Junior :)";
let indiceNome = 0;

nome.textContent = "";

nome.style.borderRight = "2px solid #a46b50";
nome.style.paddingRight = "5px";

function digitarNome() {
    if (indiceNome < textoNome.length) {

    nome.textContent += textoNome.charAt(indiceNome);

    indiceNome++;

    setTimeout(digitarNome, 120);

} else {

    nome.style.animation = "piscarCursor 0.8s infinite";

}
}
setTimeout(digitarNome, 700);

/* =================================
ANIMAÇÃO AO ROLAR A PÁGINA
================================= */

const secoes = document.querySelectorAll(".secao");

secoes.forEach(secao => {
secao.style.opacity = "0";
secao.style.transform = "translateY(30px)";
secao.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const observador = new IntersectionObserver((elementos) => {
    elementos.forEach(elemento => {

    if (elemento.isIntersecting) {

        elemento.target.style.opacity = "1";
        elemento.target.style.transform = "translateY(0)";

        observador.unobserve(elemento.target);
    }

});

}, {
    threshold: 0.15
});

secoes.forEach(secao => {
observador.observe(secao);
});

/* =================================
CURSOR PISCANDO
================================= */

const estilo = document.createElement("style");

estilo.textContent = `
@keyframes piscarCursor {
0%, 100% {
border-color: #a46b50;
}
 50% {
        border-color: transparent;
    }
}

`;

document.head.appendChild(estilo);