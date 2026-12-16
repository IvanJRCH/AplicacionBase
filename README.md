# AplicacionBase

Plantilla base para crear aplicaciones de escritorio con una ventana nativa, un backend local y una interfaz web moderna.

La idea del proyecto es servir como punto de partida para otras aplicaciones: ya incluye la estructura mínima para levantar un servidor local, mostrar una GUI en Svelte y empaquetar la app como binario.

## ¿Qué hace?

- Abre una **ventana nativa** (SDL) con un botón para abrir la aplicación en el navegador.
- Inicia un **servidor local** con Express sobre Bun.
- Sirve una interfaz web construida con **SvelteKit + Svelte 5 + Tailwind + Flowbite**.
- Incluye componentes base listos para reutilizar:
  - 2 dashboards (`Dashboard1.svelte`, `Dashboard2.svelte`)
  - 2 pantallas de login (`Login1.svelte`, `Login2.svelte`)

Al ejecutar la app, se levanta el servidor en `http://127.0.0.1:7070` (por defecto) y la ventana nativa permite abrir la interfaz en el navegador. Al cerrar la ventana, la aplicación finaliza.

## Tecnologías y librerías

- [Bun](https://bun.sh/) - runtime y empaquetado (`bun build --compile`).
- [@kmamal/sdl](https://www.npmjs.com/package/@kmamal/sdl) - ventana nativa y eventos.
- [@napi-rs/canvas](https://www.npmjs.com/package/@napi-rs/canvas) - canvas 2D para dibujar la UI nativa.
- [Express](https://expressjs.com/) - API/backend HTTP.
- [SvelteKit](https://kit.svelte.dev/) / [Svelte](https://svelte.dev/) - interfaz web.
- [Tailwind CSS](https://tailwindcss.com/) + [Flowbite Svelte](https://flowbite-svelte.com/) - estilos y componentes UI.
- [@bunnykit/orm](https://www.npmjs.com/package/@bunnykit/orm) - ORM para base de datos.
- [dayjs](https://day.js.org/) - manejo de fechas.
- [big.js](https://mikemcl.github.io/big.js/) - manejo preciso de números.
- [@p-vbordei/async-mutex](https://www.npmjs.com/package/@p-vbordei/async-mutex) - control de concurrencia / prevención de condiciones de carrera.

## Requisitos

- [Bun](https://bun.sh/) instalado.
- [Node.js](https://nodejs.org/) y [Yarn](https://yarnpkg.com/) (para instalar/compilar la GUI).

> Recomendación: instala las dependencias en la misma plataforma donde vas a compilar/ejecutar, ya que el proyecto usa módulos nativos (`@kmamal/sdl` y `@napi-rs/canvas`).

## Instalación

```bash
git clone https://github.com/IvanJRCH/AplicacionBase.git
cd AplicacionBase
cd gui && yarn && yarn build && cd .. && yarn
```

## Desarrollo

### Ejecutar la aplicación (backend + ventana nativa)

```bash
bun index.js
```

Esto inicia el servidor y abre la ventana nativa.

### Trabajar en la GUI

La interfaz web está en `gui/`. Para desarrollo de la UI:

```bash
cd gui
yarn dev
```

Para generar el build de la GUI:

```bash
cd gui
yarn build
```

También existe el script:

```bash
yarn build
```

(Compila la GUI y luego ejecuta `bun index.js`).

## Estructura del proyecto

```text
.
├── index.js                 # Entrada principal: ventana nativa + arranque del servidor
├── servidor.js              # Servidor Express (rutas/backend)
├── resources/               # Archivos estáticos servidos en /resources
├── gui/                     # Aplicación SvelteKit (frontend)
│   └── src/routes/
│       ├── +page.svelte     # Página principal de la GUI
│       ├── Dashboard1.svelte
│       ├── Dashboard2.svelte
│       ├── Login1.svelte
│       └── Login2.svelte
├── app.desktop              # Lanzador de escritorio para Linux
├── dist.sh                  # Script de compilación (Linux/macOS shell)
└── dist.bat                 # Script de compilación para Windows
```

### Archivos clave

- `gui/src/routes/+page.svelte`: punto de entrada de la interfaz web.
- `servidor.js`: lugar recomendado para agregar la lógica del backend/API.
- `index.js`: configuración de la ventana nativa y arranque de la app.

## Compilar y distribuir

El proyecto usa `bun build --compile` para generar binarios.

### Linux

```bash
./dist.sh
```

O:

```bash
yarn compile-linux
```

### Windows

En Windows (CMD/PowerShell), lo recomendado es compilar de forma nativa:

```bat
dist.bat
```

O:

```bash
yarn compile-windows
```

## Notas

- El servidor expone la carpeta `resources/` como estática (`/resources`).
- Puedes usar esta base como plantilla y reemplazar los dashboards/logins por la UI de tu propia aplicación.
- `app.desktop` es un lanzador de escritorio para Linux (formato freedesktop). Es un ejemplo: antes de usarlo, edita `Exec=` para que apunte a la ruta real de tu binario (por ejemplo `.../app-linux-x64`) y ajusta `Name`/`Icon` si lo necesitas. Luego puedes copiarlo a `~/.local/share/applications/` (menú de aplicaciones) o al Escritorio, y marcarlo como ejecutable (`chmod +x app.desktop`).

## Licencia

MIT
