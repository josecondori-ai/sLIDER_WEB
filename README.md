# 🖼️ Slider de Imágenes con Efecto de Columnas

Un slider de imágenes moderno y elegante con un efecto visual único de columnas animadas. Navega entre imágenes de forma fluida con múltiples métodos de control.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

## 📋 Descripción

Este proyecto presenta un slider de imágenes interactivo que divide la pantalla en columnas verticales, creando un efecto visual impactante al navegar entre imágenes. Cada columna se anima de forma independiente, generando una experiencia visual única y moderna.

## ✨ Características

- 🎨 **Efecto de columnas animadas**: Las imágenes se dividen en columnas que se animan de forma independiente
- 🖱️ **Cursor personalizado**: Cursor interactivo con efecto de seguimiento suave
- ⌨️ **Múltiples métodos de navegación**:
  - Teclado (Flechas ↑↓ o ←→)
  - Rueda del mouse
  - Swipe/Arrastre (touch y mouse)
  - Botones de navegación
- 📱 **Responsive**: Adaptado para dispositivos móviles y tablets
- ⚡ **Animaciones fluidas**: Utiliza GSAP para transiciones suaves y profesionales
- ♿ **Accesible**: Incluye atributos ARIA y texto alternativo en imágenes

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica del proyecto
- **CSS3**: Estilos y diseño visual (incluye variables CSS y mix-blend-mode)
- **JavaScript (ES6+)**: Lógica y funcionalidad del slider
- **GSAP 3.2.6**: Biblioteca de animaciones para transiciones fluidas

## 📁 Estructura del Proyecto

```
Slider_web/
│
├── index.html          # Página principal
├── css/
│   └── estilo.css      # Estilos del slider
├── js/
│   └── app.js          # Lógica y funcionalidad
└── README.md           # Documentación
```

## 🚀 Instalación y Uso

### Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/Slider_web.git
```

2. Navega al directorio del proyecto:
```bash
cd Slider_web
```

3. Abre `index.html` en tu navegador web preferido.

**Nota**: No se requiere instalación de dependencias, ya que GSAP se carga desde un CDN.

### Personalización

Para cambiar las imágenes del slider, edita el array `images` en `js/app.js`:

```javascript
let images = [
  "ruta/a/tu/imagen1.jpg",
  "ruta/a/tu/imagen2.jpg",
  "ruta/a/tu/imagen3.jpg"
];
```

Para modificar el número de columnas, cambia la constante `cols`:

```javascript
const cols = 3; // Cambia este valor (recomendado: 2-5)
```

## 🎮 Controles

| Método | Acción |
|--------|--------|
| **Flechas ↑↓** o **←→** | Navegar entre imágenes |
| **Rueda del mouse** | Desplazarse arriba/abajo |
| **Swipe/Arrastre** | Deslizar en dispositivos táctiles o con mouse |
| **Botones laterales** | Navegación manual |

## 🎨 Características Técnicas

- **Precarga de imágenes**: Las imágenes se precargan para evitar retrasos
- **Control de animaciones**: Sistema que previene animaciones simultáneas
- **Interpolación lineal (Lerp)**: Para movimientos suaves del cursor
- **Detección de dispositivos táctiles**: El cursor personalizado se oculta automáticamente en móviles
- **Variables CSS**: Uso de variables CSS para posicionamiento dinámico

## 📝 Licencia

Este proyecto está disponible bajo la licencia MIT. Siéntete libre de usarlo y modificarlo según tus necesidades.

## 👤 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)

## 🙏 Agradecimientos

- [GSAP](https://greensock.com/gsap/) por la increíble biblioteca de animaciones
- [Unsplash](https://unsplash.com/) por las imágenes de ejemplo

---

⭐ Si te gustó este proyecto, no olvides darle una estrella en GitHub!

