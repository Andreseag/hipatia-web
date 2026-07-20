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
│   │   ├── Admissions.astro   (sección "Proceso de Admisión": pasos, requisitos, fechas)
│   │   ├── Stats.astro        (contador de cifras destacadas)
│   │   ├── Testimonials.astro (testimonios, generados desde un arreglo de datos)
│   │   ├── Contact.astro      (formulario de contacto → guarda en Supabase)
│   │   └── Footer.astro
│   ├── layouts/
│   │   ├── Layout.astro       (layout público: head, fuentes, estilos globales)
│   │   └── AdminLayout.astro  (layout del panel de administración)
│   ├── lib/
│   │   └── supabaseClient.js  (cliente de Supabase compartido, usa la clave anon)
│   ├── pages/
│   │   ├── index.astro        (ensambla todos los componentes públicos)
│   │   └── admin/
│   │       ├── login.astro      (inicio de sesión del panel)
│   │       └── dashboard.astro   (listado y gestión de solicitudes)
│   ├── scripts/
│   │   ├── main.client.js            (interactividad del sitio público)
│   │   ├── admin-login.client.js     (login con Supabase Auth)
│   │   └── admin-dashboard.client.js (fetch, filtros, cambio de estado, borrado)
│   └── styles/
│       ├── global.css         (CSS original del sitio, sin cambios de reglas)
│       └── admin.css          (estilos del panel de administración)
├── supabase/
│   └── schema.sql             (tabla + políticas de seguridad — ejecutar en Supabase)
├── astro.config.mjs
├── package.json
├── .env.example                (plantilla de variables de entorno)
└── .gitignore
```

## Panel de administración de solicitudes (Supabase)

El formulario de "Solicita información" ya no simula el envío: guarda cada
solicitud en una tabla de Supabase, y puedes verlas y gestionarlas en
`/admin/dashboard`, protegido con inicio de sesión.

### 1. Crear el proyecto en Supabase

1. Crea una cuenta/proyecto gratis en [supabase.com](https://supabase.com).
2. Ve a **SQL Editor** → **New query**, pega el contenido de
   `supabase/schema.sql` y ejecútalo. Esto crea la tabla
   `solicitudes_admision` con las columnas del formulario (nombre, email,
   teléfono, programa, mensaje, estado, evento, capturado_por), la tabla
   `notas_seguimiento` (notas de seguimiento del panel admin) y la tabla
   `campanas` (para que los QR generados en `/admin/qr` persistan entre
   sesiones), junto con las reglas de seguridad (RLS):
   - Cualquiera puede **crear** una solicitud (formulario público o el
     formulario exprés de campo).
   - Solo usuarios **autenticados** pueden **leer, actualizar o eliminar**
     solicitudes, y **leer, crear o eliminar** notas (panel admin).

   > Si ya habías ejecutado `schema.sql` antes, vuelve a correr el script
   > completo — usa `create table if not exists`, `add column if not
exists` y `drop policy if exists`, así que es seguro ejecutarlo de
   > nuevo sin duplicar ni perder nada.

### 2. Crear tu(s) cuenta(s) de administrador

Por seguridad, el registro público está pensado para quedar **desactivado**:

1. En el Dashboard de Supabase: **Authentication → Providers → Email** →
   desactiva "Allow new users to sign up".
2. Ve a **Authentication → Users → Add user** y crea manualmente tu cuenta
   (correo + contraseña) para entrar a `/admin/login`. Repite por cada
   persona que necesite acceso al panel.

### 3. Variables de entorno

Copia `.env.example` a `.env` y completa con los datos de tu proyecto
(**Project Settings → API**):

```
PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
PUBLIC_SUPABASE_ANON_KEY=tu-clave-anon-publica
```

La clave "anon" es segura para exponer en el navegador: los permisos reales
los controla la Row Level Security de `schema.sql`, no esta clave. **No
subas el archivo `.env` a git** (ya está en `.gitignore`).

Al desplegar en Netlify/Vercel/similar, agrega estas mismas variables en la
configuración de entorno del sitio.

### 4. Usar el panel

- `/admin/login` — inicio de sesión.
- `/admin/dashboard` — tabla de solicitudes con:
  - búsqueda por nombre, correo o programa,
  - filtro por estado (nuevo / contactado / matriculado / descartado),
  - cambio de estado desde un selector en cada fila (se guarda al instante),
  - eliminar una solicitud,
  - botón "Actualizar" para traer los datos más recientes.

Ambas páginas llevan `<meta name="robots" content="noindex, nofollow">` para
que no aparezcan en buscadores, pero **no reemplazan la seguridad real**:
esa la da la Row Level Security de Supabase, no el `noindex`.

## Campañas de recolección en campo (eventos, ferias, colegios)

Para que tu equipo pueda recolectar prospectos en eventos y puntos físicos
(ferias, colegios, Las Colonias, etc.) sin depender de internet perfecto ni
de formularios largos:

1. Ve a **`/admin/qr`** (enlazado desde el dashboard) e ingresa el nombre
   del evento (ej. `las-colonias-2026`) y quien va a recolectar (ej.
   `maria-g`). Genera un QR y un enlace directo. La campaña queda
   guardada en Supabase (tabla `campanas`), así que sigue apareciendo
   en "Campañas guardadas" aunque cierres el navegador o entres desde
   otro dispositivo — no vive solo en la memoria de esa sesión.
2. Imprime el QR en un volante o muéstralo desde tu celular. Cualquiera
   que lo escanee llega a **`/captura`**, un formulario exprés de solo 3
   campos (nombre, celular, programa de interés) — pensado para llenarse
   parado en la calle en menos de 20 segundos, sin pedir correo.
3. Cada envío queda guardado en la misma tabla `solicitudes_admision`,
   pero con `source = 'campo'` y con el `evento` y `capturado_por` ya
   identificados automáticamente (vienen codificados en la URL del QR).
4. En **`/admin/dashboard`** puedes filtrar por evento/canal (selector
   "Todos los eventos/canales") para ver — y comparar — cuántos
   prospectos y cuántas matrículas trajo cada evento o cada persona del
   equipo. La columna "Origen" muestra el evento y quién lo capturó en
   cada fila.

Si alguien recolecta datos en papel por falta de señal, solo tiene que
abrir `/captura?evento=...&capturado_por=...` mas tarde (con datos moviles
o wifi) y digitar cada registro manualmente — es la misma pagina, no hace
falta nada especial.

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
- Se agregó una sección dedicada de Admisiones (`Admissions.astro`) con el
  proceso paso a paso, documentos requeridos y fechas clave.
- El contenido se localizó a Villanueva, Casanare, Colombia (dirección,
  teléfonos, mapa, programas técnicos reales, enlace a Facebook).
- El formulario de contacto ahora guarda cada solicitud en Supabase en vez de
  simular el envío, y se agregó un panel `/admin` para gestionarlas.
- Todo el demás contenido (textos, clases, atributos `data-*`, `aria-*`, SVGs)
  se preservó exactamente igual al original.
- El logo (`./log-hipatia.jpg`) no estaba entre los archivos subidos, así que
  la ruta ahora apunta a `/log-hipatia.jpg`. Colócalo en `public/log-hipatia.jpg`
  antes de compilar.

## Notas técnicas

- El mapa usa un `iframe` embebido de Google Maps centrado en Villanueva,
  Casanare — ajusta las coordenadas si cambias de sede.
- El panel admin trata a **cualquier usuario autenticado** como
  administrador (no hay roles separados). Para un colegio con 1-2 personas
  gestionando admisiones esto es suficiente siempre que el registro público
  esté desactivado (paso 2 arriba). Si más adelante necesitas roles
  distintos (ej. "admisiones" vs "dirección"), se puede agregar una tabla
  de perfiles con un campo de rol y ajustar las políticas de RLS.

## Comandos

| Comando           | Acción                                               |
| :---------------- | :--------------------------------------------------- |
| `npm install`     | Instala las dependencias                             |
| `npm run dev`     | Inicia el servidor de desarrollo en `localhost:4321` |
| `npm run build`   | Compila el sitio de producción en `./dist/`          |
| `npm run preview` | Previsualiza el build de producción localmente       |
