// Cinematic reel: show one slide at a time
const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('nextSlide');
let current = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
  if (nextBtn) {
    nextBtn.textContent = index === slides.length - 1 ? 'Back to slide 01 ↺' : 'Next slide →';
  }
}

if (slides.length) {
  showSlide(0);
  nextBtn.addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });
}
