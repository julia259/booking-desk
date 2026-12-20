# Booking Desk

<img src="../src/assets/icon.svg" alt="Booking Desk icon" width="112">

[English](../../README.md) · [Russian](README.ru.md) · [Spanish](README.es.md)

[![CI](https://github.com/julia259/booking-desk/actions/workflows/ci.yml/badge.svg)](https://github.com/julia259/booking-desk/actions/workflows/ci.yml)
![JavaScript ES modules](https://img.shields.io/badge/JavaScript-ES%20modules-F7DF1E?logo=javascript&logoColor=black)
![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![HTML / CSS](https://img.shields.io/badge/UI-HTML%20%2F%20CSS-4472C4)
[![License MIT](https://img.shields.io/badge/License-MIT-22A669)](../../LICENSE)

Проверка пересечений бронирований и экспорт расписания в календарь.

![Скриншот Booking Desk](images/preview.jpg)

## Возможности

- **Проверка пересечений по ресурсам.** Две записи одного ресурса не могут пересекаться; записи встык допустимы, разные ресурсы друг другу не мешают.
- **Редактор расписания.** Добавление, изменение и удаление записей, фильтр по дню, отмена последнего изменения. Дополнительные столбцы CSV сохраняются.
- **Экспорт в календарь.** Один файл `bookings.ics` со временем в UTC, экранированным текстом и переносом строк по 75 байт. У существующих записей `UID` не меняется между экспортами.
- **Строгое время.** У каждого времени должно быть явное смещение (`Z` или `+02:00`); несуществующие даты вроде 30 февраля отклоняются.
- **Данные остаются у вас.** Всё обрабатывается в браузере, ничего не отправляется; проект сохраняется на устройстве только по вашей кнопке.
- **Русский, английский и испанский**, светлая и тёмная темы, установка как приложения и работа без сети (PWA).

## Быстрый старт

Нужен [Node.js](https://nodejs.org/) 22 или новее. Устанавливать зависимости не требуется.

Windows: `app\command\Start.cmd`

macOS / Linux: `sh app/command/start.sh`

Затем откройте <http://127.0.0.1:8810/>. В терминале клавиша `O` открывает адрес в браузере по умолчанию, `Ctrl+C` останавливает сервер. Другой порт задаётся переменной `PORT`.

Приложение статическое: все пути относительные, поэтому корень репозитория можно отдавать любым статическим хостингом, например GitHub Pages.

## Формат входных данных

CSV со строкой заголовков:

```csv
resource,start,end,title
Кабинет 1,2026-11-02T09:00:00+01:00,2026-11-02T10:00:00+01:00,Консультация
Кабинет 1,2026-11-02T10:00:00+01:00,2026-11-02T10:30:00+01:00,Повторный приём
```

Необязательные столбцы: `uid` (постоянный идентификатор в календаре) и любые дополнительные, они сохраняются при редактировании.

## Разработка

```sh
make test          # или: node --test app/tests/*.test.mjs
make start         # или: node app/server/server.mjs
```

```text
index.html  sw.js  manifest.webmanifest   точки входа веб-части (в корне для статического хостинга)
app/command/   Start.cmd, Start.bat, Start.command, start.sh, clean.mjs
app/server/    локальный сервер и открытие в браузере
app/src/       код для браузера, стили и значки
app/tests/     тесты (node:test)
app/docs/      переводы и изображения
```

<details>
<summary>Обслуживание</summary>

```sh
npm run clean --prefix app         # показать то, что можно удалить (node_modules, логи, служебные файлы ОС); ничего не удаляет
npm run clean:apply --prefix app   # удалить; файлы под контролем git не затрагиваются
```

Те же команды: `make clean` и `make clean-apply`. `node app/command/clean.mjs --runtime` дополнительно считает мусором `runtime/`. Работает автономно, файлы вне этой папки не используются.

</details>

## Лицензия

[MIT](../../LICENSE). Автор: [d9911](https://github.com/d9911).
