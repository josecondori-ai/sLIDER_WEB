// Slider de imágenes con efecto de columnas animadas
// Navegación mediante teclado, mouse wheel, swipe y botones

const cols = 3; // Número de columnas para el efecto visual
const main = document.getElementById('main');
let parts = [];

// Array de imágenes del slider
let images = [
  "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2550&q=80",
  "https://images.unsplash.com/photo-1544198365-f5d60b6d8190?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2550&q=80",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2700&q=80"
];
let current = 0; // Índice de la imagen actual
let playing = false; // Control para evitar animaciones simultáneas

// Precargar imágenes para evitar retrasos
images.forEach(imageUrl => {
  const img = new Image();
  img.src = imageUrl;
});

// Crear las columnas del slider
for (let col = 0; col < cols; col++) {
  const part = document.createElement('div');
  part.className = 'part';
  
  const section = document.createElement('div');
  section.className = "section";
  
  const img = document.createElement('img');
  img.src = images[current];
  img.alt = `Imagen ${current + 1} del slider`;
  
  section.appendChild(img);
  part.style.setProperty('--x', -100/cols*col+'vw');
  part.appendChild(section);
  main.appendChild(part);
  parts.push(part);
}

// Opciones de animación
const animOptions = {
  duration: 2.3,
  ease: Power4.easeInOut
};

/**
 * Navega al siguiente o anterior slide
 * @param {number} dir - Dirección: 1 para siguiente, -1 para anterior
 */
function go(dir) {
  if (playing) return; // Evitar animaciones simultáneas
  
  playing = true;
  
  // Calcular el nuevo índice de imagen
  if (current + dir < 0) {
    current = images.length - 1;
  } else if (current + dir >= images.length) {
    current = 0;
  } else {
    current += dir;
  }

  /**
   * Anima la columna hacia arriba
   * @param {HTMLElement} part - Elemento de la columna
   * @param {HTMLElement} next - Nueva sección con la imagen
   * @param {number} index - Índice de la columna
   */
  function animateUp(part, next, index) {
    part.appendChild(next);
    gsap.to(part, {...animOptions, y: -window.innerHeight}).then(() => {
      part.children[0].remove();
      gsap.to(part, {duration: 0, y: 0});
      // Resetear playing solo en la última columna para evitar conflictos
      if (index === parts.length - 1) {
        playing = false;
      }
    });
  }

  /**
   * Anima la columna hacia abajo
   * @param {HTMLElement} part - Elemento de la columna
   * @param {HTMLElement} next - Nueva sección con la imagen
   * @param {number} index - Índice de la columna
   */
  function animateDown(part, next, index) {
    part.prepend(next);
    gsap.to(part, {duration: 0, y: -window.innerHeight});
    gsap.to(part, {...animOptions, y: 0}).then(() => {
      part.children[1].remove();
      // Resetear playing solo en la última columna para evitar conflictos
      if (index === parts.length - 1) {
        playing = false;
      }
    });
  }

  // Animar cada columna
  parts.forEach((part, index) => {
    const nextSection = document.createElement('div');
    nextSection.className = 'section';
    
    const img = document.createElement('img');
    img.src = images[current];
    img.alt = `Imagen ${current + 1} del slider`;
    
    nextSection.appendChild(img);

    // Alternar animación entre columnas para efecto visual
    if ((index - Math.max(0, dir)) % 2) {
      animateDown(part, nextSection, index);
    } else {
      animateUp(part, nextSection, index);
    }
  });
}

// Navegación con teclado
window.addEventListener('keydown', (e) => {
  if (['ArrowDown', 'ArrowRight'].includes(e.key)) {
    go(1);
  } else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) {
    go(-1);
  }
});

/**
 * Interpolación lineal (Lerp) para animaciones suaves
 * @param {number} start - Valor inicial
 * @param {number} end - Valor final
 * @param {number} amount - Cantidad de interpolación (0-1)
 * @returns {number} Valor interpolado
 */
function lerp(start, end, amount) {
  return (1 - amount) * start + amount * end;
}

// Configuración del cursor personalizado
const cursor = document.createElement('div');
cursor.className = 'cursor';

const cursorF = document.createElement('div');
cursorF.className = 'cursor-f';

let cursorX = 0;
let cursorY = 0;
let pageX = 0;
let pageY = 0;
const size = 8; // Tamaño del cursor principal
const sizeF = 36; // Tamaño del cursor de seguimiento
const followSpeed = 0.16; // Velocidad de seguimiento

document.body.appendChild(cursor);
document.body.appendChild(cursorF);

// Ocultar cursor personalizado en dispositivos táctiles
if ('ontouchstart' in window) {
  cursor.style.display = 'none';
  cursorF.style.display = 'none';
}

cursor.style.setProperty('--size', size + 'px');
cursorF.style.setProperty('--size', sizeF + 'px');

// Seguimiento del mouse
window.addEventListener('mousemove', (e) => {
  pageX = e.clientX;
  pageY = e.clientY;
  cursor.style.left = (e.clientX - size / 2) + 'px';
  cursor.style.top = (e.clientY - size / 2) + 'px';
});

/**
 * Loop de animación para el cursor de seguimiento
 */
function animateCursor() {
  cursorX = lerp(cursorX, pageX, followSpeed);
  cursorY = lerp(cursorY, pageY, followSpeed);
  cursorF.style.top = (cursorY - sizeF / 2) + 'px';
  cursorF.style.left = (cursorX - sizeF / 2) + 'px';
  requestAnimationFrame(animateCursor);
}

animateCursor();

// Variables para el control de swipe/arrastre
let startY;
let endY;
let isDragging = false;

/**
 * Maneja el inicio del arrastre o toque
 */
function handleDragStart(e) {
  gsap.to(cursor, {scale: 4.5});
  gsap.to(cursorF, {scale: 0.4});

  isDragging = true;
  startY = e.clientY || e.touches?.[0]?.clientY || e.targetTouches?.[0]?.clientY;
}

/**
 * Maneja el final del arrastre o toque
 */
function handleDragEnd(e) {
  gsap.to(cursor, {scale: 1});
  gsap.to(cursorF, {scale: 1});

  endY = e.clientY || endY;
  const minSwipeDistance = 40;
  
  if (isDragging && startY && Math.abs(startY - endY) >= minSwipeDistance) {
    // Determinar dirección: arriba (1) o abajo (-1)
    const direction = startY > endY ? 1 : -1;
    go(direction);
  }
  
  isDragging = false;
  startY = null;
  endY = null;
}

// Eventos de mouse y touch
window.addEventListener('mousedown', handleDragStart, false);
window.addEventListener('touchstart', handleDragStart, false);
window.addEventListener('touchmove', (e) => {
  if (isDragging) {
    endY = e.touches?.[0]?.clientY || e.targetTouches?.[0]?.clientY;
  }
}, false);
window.addEventListener('touchend', handleDragEnd, false);
window.addEventListener('mouseup', handleDragEnd, false);

// Navegación con rueda del mouse
let scrollTimeout;
function handleWheel(e) {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    const threshold = 40;
    if (e.deltaY < -threshold) {
      go(-1); // Arriba
    } else if (e.deltaY >= threshold) {
      go(1); // Abajo
    }
  }, 50);
}

window.addEventListener('mousewheel', handleWheel, false);
window.addEventListener('wheel', handleWheel, false);