# Booking Desk

<img src="../src/assets/icon.svg" alt="Booking Desk icon" width="112">

[English](../../README.md) · [Russian](README.ru.md) · [Spanish](README.es.md)

[![CI](https://github.com/julia259/booking-desk/actions/workflows/ci.yml/badge.svg)](https://github.com/julia259/booking-desk/actions/workflows/ci.yml)
![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![HTML / CSS](https://img.shields.io/badge/UI-HTML%20%2F%20CSS-4472C4)
[![License MIT](https://img.shields.io/badge/License-MIT-22A669)](../../LICENSE)

Detecta conflictos de reservas y exporta horarios como calendarios.

![Captura de Booking Desk](images/preview.jpg)

## Características

- **Comprobación de conflictos por recurso.** Dos reservas del mismo recurso no pueden solaparse; las consecutivas son válidas y recursos distintos nunca entran en conflicto.
- **Editor de horarios.** Añadir, editar y eliminar reservas, filtrar por día y deshacer el último cambio. Las columnas CSV adicionales se conservan.
- **Exportación a calendario.** Un único archivo `bookings.ics` con horas en UTC, texto escapado y líneas plegadas a 75 bytes. Las reservas existentes mantienen su `UID` entre exportaciones.
- **Horas estrictas.** Cada hora necesita un desfase explícito (`Z` o `+02:00`); se rechazan fechas imposibles como el 30 de febrero.
- **Privado por diseño.** Todo se procesa en el navegador. No se sube nada; el proyecto se guarda en el dispositivo solo cuando pulsas el botón.
- **Ruso, inglés y español**, temas claro y oscuro, instalable y utilizable sin conexión (PWA).

## Inicio rápido

Requiere [Node.js](https://nodejs.org/) 22 o superior. No hay dependencias que instalar.

Windows: `app\command\Start.cmd`

macOS / Linux: `sh app/command/start.sh`

Después abre <http://127.0.0.1:8810/>. En una terminal, la tecla `O` lo abre en el navegador predeterminado y `Ctrl+C` detiene el servidor. Usa la variable `PORT` para otro puerto.

La aplicación es estática: todas las rutas son relativas, así que la raíz del repositorio también puede servirse desde cualquier alojamiento estático, por ejemplo GitHub Pages.

## Formato de entrada

CSV con fila de encabezado:

```csv
resource,start,end,title
Sala A,2026-11-02T09:00:00+01:00,2026-11-02T10:00:00+01:00,Consulta
Sala A,2026-11-02T10:00:00+01:00,2026-11-02T10:30:00+01:00,Seguimiento
```

Columnas opcionales: `uid` (identificador estable del calendario) y cualquier columna adicional, que se conserva al editar.

## Desarrollo

```sh
make test          # o: node --test app/tests/*.test.mjs
make start         # o: node app/server/server.mjs
```

```text
index.html  sw.js  manifest.webmanifest   puntos de entrada web (en la raíz para alojamiento estático)
app/command/   Start.cmd, Start.bat, Start.command, start.sh, clean.mjs
app/server/    servidor local y apertura en el navegador
app/src/       código del navegador, estilos e iconos
app/tests/     pruebas (node:test)
app/docs/      traducciones e imágenes
```

<details>
<summary>Mantenimiento</summary>

```sh
npm run clean --prefix app         # lista lo que se puede borrar (node_modules, logs, archivos del sistema); no borra nada
npm run clean:apply --prefix app   # lo borra; los archivos rastreados por git nunca se eliminan
```

También: `make clean` y `make clean-apply`. `node app/command/clean.mjs --runtime` trata además `runtime/` como basura. Es autónomo: no usa archivos fuera de esta carpeta.

</details>

## Licencia

[MIT](../../LICENSE). Autor: [d9911](https://github.com/d9911).
