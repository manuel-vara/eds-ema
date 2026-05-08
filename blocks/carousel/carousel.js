export default function decorate(block) {
  const rows = [...block.children];
  if (rows.length <= 1) return;

  let currentSlide = 0;
  const totalSlides = rows.length;

  function showSlide(index) {
    const container = block.querySelector(':scope > div');
    if (!container) return;
    const slideWidth = container.offsetWidth;
    container.scrollTo({ left: slideWidth * index, behavior: 'smooth' });
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % totalSlides);
  }

  const interval = setInterval(nextSlide, 5000);

  block.addEventListener('mouseenter', () => clearInterval(interval));
}
