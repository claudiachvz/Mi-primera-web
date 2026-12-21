# Mi primera web

Landing page de un restaurante, hecha con **HTML, CSS y JavaScript** puro (sin frameworks). Fue mi primer proyecto web.

## Qué tiene

- Cabecera con imagen de fondo y menú de navegación que se convierte en menú desplegable en móvil (checkbox + CSS, sin JavaScript).
- Secciones de desayunos, calidad de los productos, catálogo de productos y descarga de la app.
- **Carrito de compra** en JavaScript: añadir productos, ver el carrito desde el icono, eliminar un producto o vaciarlo entero.
- Diseño responsive con media queries.

## Cómo verla

No necesita instalación: clona el repositorio y abre `index.html` en el navegador.

```bash
git clone https://github.com/claudiachvz/Mi-primera-web.git
cd Mi-primera-web
open index.html     # macOS (en Windows: start index.html)
```

## Estructura

```
├── index.html     # Página
├── style.css      # Estilos y responsive
├── script.js      # Lógica del carrito
└── Imagenes/      # Imágenes de la página
```

## Qué aprendí

- Maquetar una página completa con HTML semántico y CSS (Flexbox, media queries).
- Hacer un menú responsive solo con CSS.
- Manipular el DOM con JavaScript: eventos, delegación de eventos y crear filas de una tabla dinámicamente.
