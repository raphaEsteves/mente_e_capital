const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const sections = document.querySelectorAll('.genre-section');

let currentCategory = 'todos';

function updateCatalog() {
  const term = searchInput.value.toLowerCase().trim();

  sections.forEach(section => {
    const sectionCategory = section.getAttribute('data-category');
    const cards = section.querySelectorAll('.card');
    const categoryMatches = currentCategory === 'todos' || sectionCategory === currentCategory;

    if (!categoryMatches) {
      section.style.display = 'none';
      return;
    }

    let visibleCardsCount = 0;

    cards.forEach(card => {
      const cardText = card.innerText.toLowerCase();
      const matchesSearch = term === '' || cardText.includes(term);

      if (matchesSearch) {
        card.style.display = 'flex';
        visibleCardsCount++;
      } else {
        card.style.display = 'none';
      }
    });

    section.style.display = visibleCardsCount > 0 ? 'block' : 'none';
  });
}

// Botões de filtro por categoria
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.getAttribute('data-filter');
    updateCatalog();
  });
});

// Busca por título, autor ou descrição
searchInput.addEventListener('input', updateCatalog);

// Navegação linear (setas ‹ e ›) em cada seção
sections.forEach(section => {
  const track = section.querySelector('.carousel-track');
  const prevBtn = section.querySelector('.prev-btn');
  const nextBtn = section.querySelector('.next-btn');

  if (!track || !prevBtn || !nextBtn) return;

  const scrollStep = 310;

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });
});
