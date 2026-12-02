console.log("JavaScript conectado!");

/* ===== Ano automático no rodapé ===== */
const anoAtual = new Date().getFullYear();
document.getElementById("ano").textContent = anoAtual;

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