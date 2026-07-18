# Hipatia — Sitio web (Astro)

Conversión del sitio estático `index.html` original a un proyecto [Astro](https://astro.build).

## Estructura del proyecto

```
/
├── public/
│   └── log-hipatia.jpg      ← agrega aquí el logo (no incluido en el HTML original subido)
├── src/
│   ├── components/
│   │   ├── Header.astro       (encabezado fijo + menú móvil)
│   │   ├── Hero.astro         (sección "Inicio")
│   │   ├── Philosophy.astro   (sección "Nosotros" / filosofía)
│   │   ├── Programs.astro     (sección "Programas académicos" con filtros)
│   │   ├── Stats.astro        (contador de cifras destacadas)
│   │   ├── Testimonials.astro (testimonios, generados desde un arreglo de datos)
│   │   ├── Contact.astro      (formulario de contacto + info + mapa)
│   │   └── Footer.astro
│   ├── layouts/
│   │   └── Layout.astro       (head, fuentes, estilos globales, slot de body)
│   ├── pages/
│   │   └── index.astro        (ensambla todos los componentes)
│   ├── scripts/
│   │   └── main.client.js     (toda la interactividad: scroll, menú móvil,
│   │                            animaciones fade-in, contador de stats,
│   │                            scroll suave, filtros de programas,
│   │                            expandir/colapsar tarjetas, validación de formulario)
│   └── styles/
│       └── global.css         (CSS original, sin cambios de reglas)
├── astro.config.mjs
├── package.json
└── .gitignore
```

## Qué cambió respecto al HTML original

- El único archivo `index.html` (2500 líneas) se dividió en componentes Astro
  reutilizables, uno por sección de la página.
- El bloque `<style>` se movió tal cual a `src/styles/global.css` e importado
  desde el layout — ninguna regla CSS fue modificada.
- El bloque `<script>` se movió a `src/scripts/main.client.js` y se referencia
  desde el layout; Astro lo empaqueta y minifica automáticamente en el build.
- Los testimonios ahora se generan a partir de un arreglo de datos en el
  frontmatter de `Testimonials.astro`, evitando repetir el SVG de 5 estrellas
  a mano en cada tarjeta.
- Todo el demás contenido (textos, clases, atributos `data-*`, `aria-*`, SVGs)
  se preservó exactamente igual al original.
- El logo (`./log-hipatia.jpg`) no estaba entre los archivos subidos, así que
  la ruta ahora apunta a `/log-hipatia.jpg`. Colócalo en `public/log-hipatia.jpg`
  antes de compilar.

## Notas técnicas

- El formulario de contacto usa la misma simulación de envío del original
  (`setTimeout`, sin backend real). Para producción, conéctalo a un endpoint,
  Formspree, Netlify Forms o similar.
- El mapa usa el mismo `iframe` de OpenStreetMap del HTML original — actualiza
  el `bbox`/`marker` con las coordenadas reales del colegio.

## Comandos

| Comando           | Acción                                          |
| :----------------- | :----------------------------------------------- |
| `npm install`       | Instala las dependencias                        |
| `npm run dev`        | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build`       | Compila el sitio de producción en `./dist/`     |
| `npm run preview`      | Previsualiza el build de producción localmente  |
