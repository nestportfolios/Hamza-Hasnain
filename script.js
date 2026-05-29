const revealElements = document.querySelectorAll('.reveal');
const heroSlides = document.querySelectorAll('.hero-photo');
const leafField = document.querySelector('.leaf-field');

if (leafField) {
  const leafCount = 48;

  for (let index = 0; index < leafCount; index += 1) {
    const leaf = document.createElement('span');
    // assign a random leaf variant for visual variety
    const type = Math.floor(Math.random() * 3) + 1;
    leaf.className = `leaf leaf-${type}`;

    const startX = Math.random() * 100;
    const driftX = (Math.random() * 28 - 14).toFixed(2);
    const scale = (0.75 + Math.random() * 0.85).toFixed(2);
    const duration = (14 + Math.random() * 14).toFixed(2);
    const delay = (-Math.random() * 18).toFixed(2);
    const rotation = (Math.random() * 360).toFixed(2);

    leaf.style.setProperty('--start-x', `${startX}vw`);
    leaf.style.setProperty('--drift-x', `${driftX}vw`);
    leaf.style.left = `${startX}vw`;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.animationDelay = `${delay}s`;
    leaf.style.transform = `scale(${scale}) rotate(${rotation}deg)`;
    // add subtle per-leaf opacity variation for depth
    leaf.style.opacity = (0.45 + Math.random() * 0.35).toString();

    leafField.appendChild(leaf);
  }
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => observer.observe(element));

if (heroSlides.length > 1) {
  let activeSlideIndex = 0;

  const showSlide = (index) => {
    heroSlides.forEach((slide, slideIndex) => {
      slide.classList.toggle('is-active', slideIndex === index);
    });
  };

  window.setInterval(() => {
    activeSlideIndex = (activeSlideIndex + 1) % heroSlides.length;
    showSlide(activeSlideIndex);
  }, 3500);
}
