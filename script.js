// MENU MOBILE (OFFCANVAS)
const menuToggle = document.getElementById('menuToggle');
const offcanvasMenu = document.getElementById('offcanvasMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');

menuToggle.addEventListener('click', () => {
  offcanvasMenu.classList.add('active');
  overlay.classList.add('active');
});

closeMenu.addEventListener('click', () => {
  offcanvasMenu.classList.remove('active');
  overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
  offcanvasMenu.classList.remove('active');
  overlay.classList.remove('active');
});

//SEÃO HERO
//SLIDES
const slides = document.querySelectorAll('.hero-slider .slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentSlide = 0;
let slideInterval = setInterval(showNextSlide, 6000);

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
    dots[i].classList.toggle('active', i === index);
  });
  currentSlide = index;
}

function showNextSlide() {
  let next = (currentSlide + 1) % slides.length;
  showSlide(next);
}

function showPrevSlide() {
  let prev = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(prev);
}

// Eventos de clique
nextBtn.addEventListener('click', () => {
  showNextSlide();
  resetInterval();
});

prevBtn.addEventListener('click', () => {
  showPrevSlide();
  resetInterval();
});

dots.forEach(dot => {
  dot.addEventListener('click', () => {
    let index = parseInt(dot.dataset.index);
    showSlide(index);
    resetInterval();
  });
});

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(showNextSlide, 6000);
}

//GALERIA
// Filtro
const filtroBtns = document.querySelectorAll('.filtro-btn');
const galeriaGrid = document.getElementById('galeriaGrid');
let imagensGaleria = Array.from(document.querySelectorAll('.item-galeria'));

filtroBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filtroBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filtro = btn.dataset.filtro;

    imagensGaleria.forEach(img => {
      if (filtro === 'todos' || img.classList.contains(filtro)) {
        img.classList.remove('hide');
      } else {
        img.classList.add('hide');
      }
    });
  });
});

// Lightbox com navegação
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeLightbox = document.getElementById('closeLightbox');
const prevImgBtn = document.getElementById('prevImg');
const nextImgBtn = document.getElementById('nextImg');

let imagensVisiveis = [];
let indiceAtual = 0;

// FILTRAR IMAGENS
function atualizarImagensVisiveis() {
  imagensVisiveis = Array.from(document.querySelectorAll('.item-galeria:not(.hide)'));
}

// Abrir o lightbox
function abrirLightbox(index) {
  atualizarImagensVisiveis();
  const item = imagensVisiveis[index];
  const img = item.querySelector('img');
  const legenda = item.dataset.legenda || img.alt;
  lightboxImg.src = img.src;
  lightboxCaption.textContent = legenda;
  lightbox.style.display = 'flex';
  indiceAtual = index;
}

// clique nas imagens
galeriaGrid.addEventListener('click', e => {
  const item = e.target.closest('.item-galeria');
  if (!item || item.classList.contains('hide')) return;
  atualizarImagensVisiveis();
  const index = imagensVisiveis.indexOf(item);
  if (index !== -1) abrirLightbox(index);
});

// Fechar
closeLightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

//Setas de Navegar entre imagens
prevImgBtn.addEventListener('click', () => {
  if (imagensVisiveis.length === 0) return;
  indiceAtual = (indiceAtual - 1 + imagensVisiveis.length) % imagensVisiveis.length;
  abrirLightbox(indiceAtual);
});

nextImgBtn.addEventListener('click', () => {
  if (imagensVisiveis.length === 0) return;
  indiceAtual = (indiceAtual + 1) % imagensVisiveis.length;
  abrirLightbox(indiceAtual);
});

// Clicar fora para fechar
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});


// FROMULÁRIO
document.getElementById("formContato").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Mensagem enviada com sucesso!");
  this.reset();
});


//CARDS DE TESTEMUNHOS
let indexAtual = 0;
const cards = document.querySelectorAll('.card-testemunho');
const preBtn = document.getElementById('prevTestemunho');
const nexBtn = document.getElementById('nextTestemunho');
const slider = document.getElementById('sliderTestemunhos');
const bolinhas = document.querySelectorAll('#indicadoresTestemunho .bolinha');

function mostrarCard(index) {
  cards.forEach((card, i) => {
    card.classList.remove('ativo');
    if (i === index) card.classList.add('ativo');
  });

  bolinhas.forEach((b, i) => {
    b.classList.toggle('ativa', i === index);
  });
}

function proximoCard() {
  indexAtual = (indexAtual + 1) % cards.length;
  mostrarCard(indexAtual);
}

function anteriorCard() {
  indexAtual = (indexAtual - 1 + cards.length) % cards.length;
  mostrarCard(indexAtual);
}

nextBtn.addEventListener('click', proximoCard);
prevBtn.addEventListener('click', anteriorCard);

// Bolinhas
bolinhas.forEach((b, i) => {
  b.addEventListener('click', () => {
    indexAtual = i;
    mostrarCard(i);
  });
});

// Auto-slide
let intervalo = setInterval(proximoCard, 6000);

// Pausar ao passar o mouse
slider.addEventListener('mouseenter', () => clearInterval(intervalo));
slider.addEventListener('mouseleave', () => intervalo = setInterval(proximoCard, 6000));
