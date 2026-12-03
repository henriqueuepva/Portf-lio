console.log("JavaScript conectado!");

/* ===== Ano automático no rodapé ===== */
const anoAtual = new Date().getFullYear();
document.getElementById("ano").textContent = anoAtual;

/* ===== Efeito de digitação ===== */
const textoDigitado = document.getElementById("digitando");

const frases = [
  "Desenvolvedor em formação",
  "Empreendedor",
  "Futuro engenheiro de software",
  "Entusiasta de Arduino e C++"
];

const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let indiceFrase = 0;
let indiceLetra = 0;
let apagando = false;

function digitar() {
  const fraseAtual = frases[indiceFrase];

  if (apagando) {
    indiceLetra--;
  } else {
    indiceLetra++;
  }

  textoDigitado.textContent = fraseAtual.slice(0, indiceLetra);

  let atraso = apagando ? 40 : 80;

  if (!apagando && indiceLetra === fraseAtual.length) {
    apagando = true;
    atraso = 1500;
  } else if (apagando && indiceLetra === 0) {
    apagando = false;
    indiceFrase = (indiceFrase + 1) % frases.length;
    atraso = 400;
  }

  setTimeout(digitar, atraso);
}

if (textoDigitado && !semAnimacao) {
  digitar();
}

/* ===== Animação de entrada ao rolar ===== */
const elementos = document.querySelectorAll("section, article");

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.15 }
);

elementos.forEach((elemento) => {
  elemento.classList.add("revelar");
  observador.observe(elemento);
});

/* ===== Menu destaca a seção atual ===== */
const linksMenu = document.querySelectorAll("nav a");
const secoes = document.querySelectorAll("main section");

const observadorMenu = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        linksMenu.forEach((link) => {
          link.classList.toggle(
            "ativo",
            link.getAttribute("href") === "#" + entrada.target.id
          );
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

secoes.forEach((secao) => observadorMenu.observe(secao));

/* ===== Formulário de contato ===== */
const formulario = document.getElementById("form-contato");
const statusForm = document.getElementById("status-form");

if (formulario) {
  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const botaoEnviar = formulario.querySelector("button");
    botaoEnviar.disabled = true;
    statusForm.className = "";
    statusForm.textContent = "Enviando...";

    try {
      const resposta = await fetch(formulario.action, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" }
      });

      if (resposta.ok) {
        statusForm.textContent = "Mensagem enviada! Obrigado pelo contato.";
        statusForm.className = "sucesso";
        formulario.reset();
      } else {
        throw new Error("Falha no envio");
      }
    } catch (erro) {
      statusForm.textContent = "Não foi possível enviar. Tente de novo ou use o e-mail abaixo.";
      statusForm.className = "erro";
    } finally {
      botaoEnviar.disabled = false;
    }
  });
}