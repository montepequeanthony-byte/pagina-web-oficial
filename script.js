// Animación de aparición al hacer scroll
const whoLines = document.querySelectorAll('.who-line');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.2 });

whoLines.forEach(line => {
  line.style.animationPlayState = 'paused'; // detener hasta que aparezca
  observer.observe(line);
});
// Scroll suave para el botón
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1500; // duración en ms

    let start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = timestamp - start;
      const ease = easeInOutCubic(progress / duration);
      window.scrollTo(0, startPosition + distance * ease);
      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  });
});

function easeInOutCubic(t) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const whoLines = document.querySelectorAll('.who-line');
const startButton = document.querySelector('.btn-start');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.2 });

// Animación pausada hasta aparecer
whoLines.forEach(line => {
  line.style.animationPlayState = 'paused';
  observer.observe(line);
});

startButton.style.animationPlayState = 'paused';
observer.observe(startButton);

    
}
// Animación de aparición para las cards al hacer scroll
const packageCards = document.querySelectorAll('.package-card');

const observerCards = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.2 });

packageCards.forEach(card => {
  card.style.animationPlayState = 'paused'; // detener hasta que aparezca
  observerCards.observe(card);
});




