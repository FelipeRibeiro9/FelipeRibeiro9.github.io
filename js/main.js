// Menu mobile
const botaoMenu = document.querySelector('.menu-botao');
const menu = document.getElementById('menu');

botaoMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', String(aberto));
  botaoMenu.setAttribute('aria-label', aberto ? botaoMenu.dataset.fechar : botaoMenu.dataset.abrir);
});

menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('aberto');
    botaoMenu.setAttribute('aria-expanded', 'false');
  }
});

// Sombra no topo ao rolar
const topo = document.getElementById('topo');
window.addEventListener('scroll', () => topo.classList.toggle('rolou', window.scrollY > 10), { passive: true });

// Link ativo conforme a seção visível
const links = [...menu.querySelectorAll('a[href^="#"]')];
const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

const observadorSecao = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#' + entrada.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secoes.forEach((s) => observadorSecao.observe(s));

// Animação de entrada dos blocos
const animar = document.querySelectorAll('.projeto-destaque, .projeto, .stack-bloco, .linha-tempo li, .pilares li');
const observadorRevelar = new IntersectionObserver((entradas, obs) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
      obs.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
animar.forEach((el) => { el.classList.add('revelar'); observadorRevelar.observe(el); });

// Ano no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();
