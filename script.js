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

// Load images when they exist. Put your files in /images with these names.
// Missing files keep the gradient placeholder.
document.querySelectorAll('.frame-img .img-note').forEach((note) => {
  const text = note.textContent.trim();
  if (!text.toLowerCase().startsWith('images/')) return;
  const img = new Image();
  img.onload = () => {
    note.parentElement.style.backgroundImage = `url("${text}")`;
  };
  img.src = text;
});
