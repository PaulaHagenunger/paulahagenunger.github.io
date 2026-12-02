const lightbox = document.querySelector('#lightbox');
const enlarged = lightbox.querySelector('img');
for (const button of document.querySelectorAll('[data-image]')) {
  button.addEventListener('click', () => {
    const thumbnail = button.querySelector('img');
    enlarged.src = thumbnail.src;
    enlarged.alt = thumbnail.alt;
    lightbox.showModal();
  });
}

const funFacts = document.querySelector('#fun-facts');
document.querySelector('#open-fun-facts').addEventListener('click', () => funFacts.showModal());

const funFactsTrack = funFacts.querySelector('.fun-facts-slides');
const funFactsSlides = [...funFactsTrack.querySelectorAll('figure')];
const funFactsPosition = funFacts.querySelector('.fun-facts-dots');
const funFactsDots = funFactsSlides.map((_, index) => {
  const dot = document.createElement('span');
  dot.setAttribute('aria-hidden', 'true');
  dot.classList.toggle('is-current', index === 0);
  funFactsPosition.append(dot);
  return dot;
});
let funFactsIndex = 0;

function moveFunFacts(direction) {
  funFactsSlides[funFactsIndex].hidden = true;
  funFactsDots[funFactsIndex].classList.remove('is-current');
  funFactsIndex = (funFactsIndex + direction + funFactsSlides.length) % funFactsSlides.length;
  funFactsSlides[funFactsIndex].hidden = false;
  funFactsDots[funFactsIndex].classList.add('is-current');
  funFactsPosition.setAttribute('aria-label', `Bild ${funFactsIndex + 1} von ${funFactsSlides.length}`);
}

for (const button of funFacts.querySelectorAll('[data-fun-direction]')) {
  button.addEventListener('click', () => moveFunFacts(Number(button.dataset.funDirection)));
}
funFacts.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveFunFacts(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
