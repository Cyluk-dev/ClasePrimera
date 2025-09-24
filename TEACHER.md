# Lección: Cambiando el Fondo de la Web en React

¡Hola! Soy tu profesor de React. Vamos a aprender cómo cambiar el fondo de toda la aplicación web. En React, el fondo de la página se controla principalmente a través de CSS. Dado que estás aprendiendo React, te explicaré paso a paso cómo hacerlo de manera correcta.

## ¿Dónde cambiar el fondo?

En una aplicación React creada con Vite (como la tuya), el CSS global se maneja en el archivo `src/index.css`. Este archivo afecta a toda la aplicación porque se importa en `src/main.tsx`.

Para cambiar el fondo de toda la web, necesitas modificar el selector `body` o `html` en `src/index.css`.

## Pasos para cambiar el fondo:

1. **Abre el archivo `src/index.css`**:
   - Este archivo contiene los estilos globales de tu aplicación.

2. **Modifica el selector `body`**:
   - Agrega o cambia la propiedad `background` en el selector `body`.
   - Por ejemplo, para un fondo azul claro:
     ```css
     body {
       background: lightblue;
     }
     ```
   - O para un gradiente:
     ```css
     body {
       background: linear-gradient(to bottom, #ffffff, #f0f0f0);
     }
     ```

3. **Guarda el archivo**:
   - Los cambios se aplicarán automáticamente gracias a Vite.

## ¿Por qué `body` y no otro elemento?

- El elemento `body` es el contenedor principal de todo el contenido HTML de tu página.
- Cambiar su fondo afecta a toda la web, a menos que algún componente hijo tenga su propio fondo que lo cubra.

## Práctica:

Intenta cambiar el fondo en `src/index.css`. Por ejemplo, pon un color sólido o un gradiente. Si tienes dudas, pregúntame.

¡Sigue practicando! En la próxima lección, podemos hablar de componentes y estado.

==========================================================================================================================================

## Lección: Creando y Integrando un Componente de Menú

¡Hola de nuevo! Veo que has creado `src/component/menu.tsx` y `src/component/menu.module.css`. Vamos a aprender cómo crear un componente de menú y hacerlo aparecer en tu aplicación usando buenas prácticas de React.

### Buenas Prácticas para Componentes en React:

1. **Componentes Funcionales**: Usa funciones en lugar de clases para simplicidad.
2. **CSS Modules**: Para estilos locales y evitar conflictos globales.
3. **Estructura de Archivos**: Organiza componentes en carpetas con su CSS correspondiente.
4. **JSX Semántico**: Usa elementos HTML apropiados.

### Paso 1: Crear el Componente Menu

En `src/component/menu.tsx`, escribe un componente simple de menú:

```tsx
import styles from './menu.module.css';

const Menu = () => {
  return (
    <nav className={styles.menu}>
      <ul className={styles.menuList}>
        <li className={styles.menuItem}>
          <a href="#home" className={styles.menuLink}>Inicio</a>
        </li>
        <li className={styles.menuItem}>
          <a href="#about" className={styles.menuLink}>Acerca de</a>
        </li>
        <li className={styles.menuItem}>
          <a href="#contact" className={styles.menuLink}>Contacto</a>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
```

### Paso 2: Estilos con CSS Modules

En `src/component/menu.module.css`, agrega estilos:

```css
.menu {
  background-color: #333;
  padding: 1rem;
}

.menuList {
  list-style: none;
  display: flex;
  gap: 1rem;
  margin: 0;
  padding: 0;
}

.menuItem {
  /* Estilos para cada item */
}

.menuLink {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.menuLink:hover {
  background-color: #555;
}
```

### Paso 3: Integrar el Menú en App.tsx

En `src/App.tsx`, importa y usa el componente Menu:

```tsx
import { useState } from 'react';
import './App.css';
import Menu from './component/menu';  // Importa el componente

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Menu />  {/* Renderiza el menú */}
      {/* Resto de tu aplicación */}
    </>
  );
}

export default App;
```

### ¿Por qué estas buenas prácticas?

- **CSS Modules**: Evitan conflictos de nombres de clases globales.
- **Componentes Reutilizables**: Puedes usar Menu en cualquier parte de la app.
- **Separación de Preocupaciones**: Lógica en TSX, estilos en CSS.

### Práctica:

Implementa el menú como se muestra arriba. Luego, personalízalo con tus propios estilos o enlaces. Si necesitas agregar funcionalidad (como navegación con React Router), dime y lo explicamos en la próxima lección.

¡Excelente trabajo creando la estructura! Sigue aprendiendo.