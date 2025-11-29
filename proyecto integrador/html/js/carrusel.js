// Obtener los elementos del DOM
const sliderWrapper = document.querySelector('.slider-wrapper');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const slides = document.querySelectorAll('.slide');

// Variables de estado
let currentSlide = 0;
const totalSlides = slides.length;

// Función principal para mover el slider
function updateSlider() {
    // Calcula cuánto debe moverse el slider (en porcentaje)
    // -100% para el slide 1, -200% para el slide 2, etc.
    const offset = -currentSlide * 100; 
    
    // Aplica el movimiento usando la propiedad CSS transform (más eficiente)
    sliderWrapper.style.transform = `translateX(${offset}%)`;
}

// Evento para el botón "Siguiente"
nextBtn.addEventListener('click', () => {
    // Si no es el último slide, avanza
    if (currentSlide < totalSlides - 1) {
        currentSlide++;
    } else {
        // Si es el último, vuelve al primero (loop)
        currentSlide = 0;
    }
    updateSlider();
});

// Evento para el botón "Anterior"
prevBtn.addEventListener('click', () => {
    // Si no es el primer slide, retrocede
    if (currentSlide > 0) {
        currentSlide--;
    } else {
        // Si es el primero, va al último (loop)
        currentSlide = totalSlides - 1;
    }
    updateSlider();
});

// Inicializar la posición del slider al cargar la página
updateSlider();