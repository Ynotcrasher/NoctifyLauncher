<p align="center">
  <img src="docs/noctify-banner.svg" alt="Noctify Launcher — Moonrise Studio" width="100%" />
</p>

<p align="center">
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-x64-7796ef?style=flat-square&logo=windows" />
  <img alt="Предварительная версия" src="https://img.shields.io/badge/channel-preview-8e91d8?style=flat-square" />
  <img alt="Tauri" src="https://img.shields.io/badge/desktop-Tauri-5788e8?style=flat-square&logo=tauri" />
</p>

<p align="center">
  <a href="https://github.com/Ynotcrasher/NoctifyLauncher/releases"><b>Релизы</b></a> ·
  <a href="https://github.com/Ynotcrasher/NoctifyLauncher/tree/noctify/moonrise-studio"><b>Исходный код Moonrise</b></a> ·
  <a href="https://github.com/Ynotcrasher/NoctifyLauncher/issues"><b>Обратная связь</b></a>
</p>

<p align="center"><b>Русский</b> · <a href="README.en.md">English</a></p>

# Твой Minecraft. Твоя атмосфера.

**Noctify Launcher** — независимый лаунчер Minecraft на основе открытого исходного кода Modrinth App, созданный с упором на персонализацию интерфейса. Встроенный редактор Moonrise Studio позволяет настроить внешний вид лаунчера под себя.

## Moonrise Studio

| Возможность | Описание |
| :--- | :--- |
| **Живые темы** | Готовые пресеты Angel, Obsidian и Afterlife с мгновенным предпросмотром. |
| **Свои обои** | Звёздное небо, изображения JPG, PNG, WebP или видео MP4, WebM без звука. |
| **Стекло и цвет** | Настройка цвета акцента, панелей и текста, прозрачности, размытия, скругления и затемнения фона. |
| **Управление анимациями** | Отключение декоративных эффектов и пауза при потере фокуса лаунчера. |
| **Игровой режим** | При запуске Minecraft видео и декоративные анимации приостанавливаются. |
| **Обмен темами** | Импорт и экспорт настроек оформления в формате JSON. |

## Скачать для Windows

Первая тестовая сборка Moonrise Studio для Windows x64 доступна в виде **временного артефакта GitHub Actions** (требуется вход в GitHub и доступ к репозиторию).

**[Скачать тестовую сборку Windows x64](https://github.com/Ynotcrasher/NoctifyLauncher/actions/runs/50678340296)**

1. Открой страницу сборки и найди раздел Artifacts.
2. Скачай архив Noctify-Launcher-Moonrise-Windows-x64.
3. Распакуй ZIP и запусти установщик EXE.

Установщик NSIS не имеет цифровой подписи. Срок хранения артефакта — до 27 декабря 2026 года. Постоянные публичные сборки будут появляться в разделе [Releases](https://github.com/Ynotcrasher/NoctifyLauncher/releases), когда будут готовы к распространению.

После установки открой настройки внешнего вида лаунчера (Display → Moonrise Studio). Для минимальной нагрузки используй статичный фон и отключи размытие.

> Это предварительная версия. На данный момент проверена сборка Windows x64; Linux и macOS для этой версии ещё не тестировались. Перед публичным распространением необходимо проверить и удалить оставшиеся элементы оригинального брендинга.

## Разработчикам

Проверенная версия Moonrise Studio находится в ветке [`noctify/moonrise-studio`](https://github.com/Ynotcrasher/NoctifyLauncher/tree/noctify/moonrise-studio). В проекте сохранена структура исходного монорепозитория:

- `apps/app-frontend` — интерфейс лаунчера и Moonrise Studio.
- `apps/app` — настольное приложение на Tauri.
- `packages/app-lib` — ядро лаунчера.

Подробнее: [документация по разработке](https://docs.modrinth.com/contributing/theseus/) и [процесс сборки Windows](https://github.com/Ynotcrasher/NoctifyLauncher/blob/noctify/moonrise-studio/.github/workflows/noctify-windows-preview.yml).

## Авторы и лицензия

Noctify Launcher разрабатывается [Ynotcrasher](https://github.com/Ynotcrasher).

Это независимый форк, не являющийся официальным продуктом Modrinth и не одобренный Rinth, Inc.

Благодарность [разработчикам Modrinth](https://github.com/modrinth/code) за оригинальный лаунчер и монорепозиторий. Исходный код и уведомления об авторских правах распространяются на условиях соответствующих лицензий отдельных пакетов. Подробнее — в [COPYING.md](COPYING.md) и файлах лицензий. Использование оригинального брендинга Modrinth без разрешения не допускается.

<p align="center"><sub>NOCTIFY · MOONRISE STUDIO</sub></p>
