let index = 0;
const track = document.querySelector('.slider__track');
const slides = track ? track.children.length : 0;
const dots = document.querySelectorAll('.slider__dot');

function go(i) {
  if (!track || !slides) return;
  index = (i + slides) % slides; // зацикливание
  track.style.transform = 'translateX(-' + index * 100 + '%)';
  dots.forEach((d, k) => d.classList.toggle('active', k === index));
}

if (track) {
  document.querySelector('.slider__prev')
    .addEventListener('click', () => go(index - 1));
  document.querySelector('.slider__next')
    .addEventListener('click', () => go(index + 1));
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));

  let timer = setInterval(() => go(index + 1), 4000);
  const box = document.querySelector('.slider');

  box.addEventListener('mouseenter', () => clearInterval(timer));
  box.addEventListener('focusin', () => clearInterval(timer));
  box.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(() => go(index + 1), 4000);
  });
}