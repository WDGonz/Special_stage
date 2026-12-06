# Special Stage — Cultura JDM

Sitio web estático dedicado a los automóviles deportivos japoneses y a la cultura JDM. Presenta un carrusel de vehículos, una galería informativa y secciones editoriales sobre la identidad del proyecto.

## Estructura del proyecto

```text
.
├── index.html       # Página principal y contenido del sitio
├── styles.css       # Estilos, tema visual, animaciones y diseño adaptable
├── script.js        # Carrusel, videos, modales, filtros y efectos
├── images/          # Fotografías, logotipo, iconos y otros recursos gráficos
├── videos/          # Clips MP4 del carrusel, nombrados por vehículo
└── .gitattributes   # Configuración de Git para los archivos del repositorio
```

La carpeta `images/` también contiene una copia adicional de `index.html` y `styles.css`. El punto de entrada principal del proyecto es el `index.html` ubicado en la raíz.

## Secciones y funcionamiento

- **Navegación:** enlaces internos a Inicio, El garage y Cultura JDM.

- **Carrusel principal:** 14 slides con indicadores que muestran el progreso de cada slide, contador grande, controles anterior/siguiente y reproducción automática cada cinco segundos. Incluye un botón para pausar o reanudar; la reproducción se pausa al navegar con el teclado y comienza pausada si el sistema solicita movimiento reducido. Cada slide anima su entrada (titular enmascarado, descripción, botón) y aplica un zoom lento tipo Ken Burns; en escritorio hay paralaje con el puntero.

- **Garage:** galería de 14 tarjetas informativas y una invitación al garage clásico. Su modal presenta 12 deportivos japoneses de las décadas de 1960, 1970, 1980 y 1990.

- **Cultura JDM:** sección editorial con imagen de fondo y texto sobre el propósito del sitio.

- **Cierre y pie de página:** llamada a volver al inicio e iconos de redes sociales.

- **Imágenes:** los recursos se sirven desde `images/`. Las imágenes secundarias usan carga diferida y la imagen del primer slide tiene prioridad de carga.
- **Videos del carrusel:** cada `article.carousel-item` declara su clip en `data-video`. Los slides de GT-R, Supra, Lancer Evolution, GTO, NSX, Impreza STI, Sprinter Trueno y Civic Type R usan video con su foto como `poster`. Los demás (S2000, RX-7, Silvia S15, Corolla Levin, Integra Type R y Supra 2JZ) esperan `videos/s2000.mp4`, `videos/rx7-fd.mp4`, `videos/silvia-s15.mp4`, `videos/ae86-levin.mp4`, `videos/integra-dc2.mp4` y `videos/supra-2jz.mp4`: mientras el archivo no exista se muestra la imagen con efecto Ken Burns, y en cuanto lo copies a `videos/` se reproduce solo, sin tocar el código. Solo se carga el video del slide activo (y el saliente durante el fundido); se pausan fuera de pantalla y con la pestaña oculta.

- **Efectos y animaciones:** preloader, barra de progreso de scroll, cabecera fija que se oculta al bajar y menú móvil, marquesina de modelos, filtros por marca generados desde las tarjetas, revelado escalonado al hacer scroll, tilt 3D con brillo en las tarjetas, contadores animados, paralaje en la sección de cultura, cursor personalizado y botones magnéticos (solo con puntero fino) y animaciones de entrada en los modales. Todo respeta `prefers-reduced-motion`.

- **Adaptabilidad:** la galería usa tres columnas en escritorio, dos en tablet y una en pantallas pequeñas.

El carrusel usa Bootstrap cuando la biblioteca está disponible. Si no carga desde el CDN, conserva controles e indicadores con una implementación alternativa en JavaScript y estilos locales.

## Tecnologías

- **HTML5:** estructura semántica, navegación y contenido.
- **CSS3:** diseño visual, variables, transiciones y reglas responsive mediante media queries.
- **JavaScript vanilla:** controles alternativos del carrusel, preferencias de movimiento reducido y control de reproducción.
- **Bootstrap 5.3.3:** estilos y componente de carrusel, cargados desde jsDelivr.
- **Google Fonts:** Barlow Condensed y DM Sans.
- **Recursos locales:** imágenes AVIF, WebP, JPEG/JFIF, SVG y PNG.

El proyecto no requiere backend, proceso de compilación ni dependencias locales de npm. Bootstrap y Google Fonts sí requieren conexión a Internet; el sitio cuenta con estilos de respaldo para el carrusel si Bootstrap no está disponible.



Technologies That I used👨🏻‍💻
[![My Skills](https://skillicons.dev/icons?i=html,css,bootstrap,js,git,github,vscode)]