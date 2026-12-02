const related = document.querySelector('.related-articles');
const track = related.querySelector('.related-track');
const controls = related.querySelector('.related-controls');
const pauseButton = controls.querySelector('[data-related-action="pause"]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
let moving = false;

function shuffled(cards) {
  for (let index = cards.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [cards[index], cards[other]] = [cards[other], cards[index]];
  }
  return cards;
}

const cards = [...track.children];
track.append(
  ...shuffled(cards.filter(card => ['data', 'bi'].includes(card.dataset.category))),
  ...shuffled(cards.filter(card => !['data', 'bi'].includes(card.dataset.category)))
);

function updateVisibleCards() {
  const visible = window.matchMedia('(max-width: 500px)').matches ? 1
    : window.matchMedia('(max-width: 800px)').matches ? 2 : 3;
  [...track.children].forEach((card, index) => { card.inert = index >= visible; });
}

function updatePauseButton() {
  pauseButton.setAttribute('aria-pressed', String(paused));
  pauseButton.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
}

function moveRelated(direction) {
  if (moving || track.children.length < 2) return;
  const first = track.firstElementChild;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = first.getBoundingClientRect().width + gap;
  moving = true;

  if (direction < 0) track.prepend(track.lastElementChild);

  const finish = () => {
    if (direction > 0) track.append(first);
    moving = false;
    updateVisibleCards();
  };

  if (reducedMotion.matches || !track.animate) {
    finish();
    return;
  }

  const offsets = direction > 0 ? [0, -step] : [-step, 0];
  const animation = track.animate(offsets.map(offset => ({
    transform: `translateX(${offset}px)`
  })), { duration: 350, easing: 'ease-in-out' });
  animation.onfinish = finish;
  animation.oncancel = finish;
}

controls.addEventListener('click', event => {
  const action = event.target.closest('button')?.dataset.relatedAction;
  if (action === 'pause') {
    paused = !paused;
    updatePauseButton();
  } else if (action) {
    moveRelated(action === 'next' ? 1 : -1);
  }
});

reducedMotion.addEventListener('change', event => {
  if (!event.matches) return;
  paused = true;
  updatePauseButton();
});
window.addEventListener('resize', updateVisibleCards);
updateVisibleCards();
updatePauseButton();
related.classList.add('related-ready');
controls.hidden = false;

window.setInterval(() => {
  if (paused || document.hidden || track.matches(':hover, :focus-within')) return;
  moveRelated(1);
}, 3000);
