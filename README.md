# Mi Aplicación React - Aprendiendo con el Profesor

¡Bienvenido a mi aplicación web construida con React! Este proyecto es el resultado de mi aprendizaje de React, guiado por mi profesor. Incluye navegación, componentes reutilizables, estilos con CSS Modules y más.

## Descripción

Una aplicación web moderna con páginas para Home, Blog y Us. Incluye un menú de navegación, una sección hero con fondo de pantalla completa, y una galería de videos en cuadrícula.

## Características

- **Navegación React Router**: Rutas para `/`, `/blog`, `/us`.
- **Componentes Reutilizables**: Menu, HeroSection, MediaVideos.
- **Estilos con CSS Modules**: Estilos locales y variables CSS globales.
- **Responsive Design**: Diseño adaptable con grid y flexbox.
- **Videos Locales**: Reproducción de videos MP4 desde `public/`.
- **Tema Personalizado**: Colores definidos en `:root` (negro, rojo, cyan, etc.).

## Tecnologías Usadas

- **React 18** con TypeScript
- **Vite** para desarrollo rápido
- **React Router DOM** para navegación
- **CSS Modules** para estilos encapsulados
- **ESLint** para linting

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repo>
   cd <nombre-del-proyecto>
   ```

2. Instala dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Abre `http://localhost:5173` en tu navegador.

## Uso

- **Home (`/`)**: Página principal con hero y videos destacados.
- **Blog (`/blog`)**: Página para contenido de blog (placeholder).
- **Us (`/us`)**: Página sobre nosotros (placeholder).
- Navega usando el menú superior.

## Estructura del Proyecto

```
src/
├── component/
│   ├── HeroSection.tsx & .module.css    # Sección hero reutilizable
│   ├── MediaVideos.tsx & .module.css    # Galería de videos
│   ├── menu.tsx & .module.css           # Menú de navegación
│   ├── Home.tsx & .module.css           # Página Home
│   ├── Blog.tsx & .module.css           # Página Blog
│   └── Us.tsx & .module.css             # Página Us
├── App.tsx                              # Componente principal con rutas
├── main.tsx                             # Punto de entrada
├── index.css                             # Estilos globales y variables
└── ...
public/
├── Golden.mp4                           # Videos de ejemplo
├── TheKing.mp4
└── NataelCanoBZRP.mp4
```

## Componentes Principales

### Menu
- Barra de navegación fija con enlaces a rutas.
- Estilos: Fondo negro, texto blanco, hover rojo.

### HeroSection
- Sección de pantalla completa con título y descripción.
- Fondo: Imagen SVG desde `public/`.
- Props: `title`, `description` para personalización.

### MediaVideos
- Galería de videos en grid de 3 columnas.
- Props: `videos` (array de rutas), `title`.
- Estilos: Centrado, responsive.

## Variables CSS

Definidas en `src/index.css`:
```css
:root {
  --primary: #1a1a1a;      /* Negro */
  --secondary: #fb0056ff;  /* Rojo */
  --accent: #00f3ff;       /* Cyan */
  --card-bg: #2d2d2d;      /* Gris oscuro */
  --text: #e0e0e0;         /* Blanco */
}
```

## Desarrollo

- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Linting**: `npm run lint`

## Lecciones Aprendidas

- Componentes funcionales y props.
- CSS Modules para estilos locales.
- React Router para SPA.
- Manejo de archivos estáticos.
- Debugging de errores comunes.

¡Gracias a mi profesor por guiarme en este viaje de aprendizaje!

## Licencia

Este proyecto es para fines educativos.
S