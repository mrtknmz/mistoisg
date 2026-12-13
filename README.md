# MistoISG

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Stack: Next.js 15 + React 19](https://img.shields.io/badge/Stack-Next.js%2015%20%7C%20React%2019%20%7C%20TypeScript-000000.svg)](#tech-stack)

An open-source **Occupational Medicine (İşyeri Hekimliği / İSG)** study and exam preparation platform designed for medical doctors preparing for Turkish occupational health & safety board examinations.

## Features

- **Structured Curriculum & Clinical Cases:** Modular topic index covering Turkish occupational health legislation (2025–2026 updates), toxicology, epidemiology, and clinical cases.
- **Spaced-Repetition Flashcards & Mock Exams:** 50-question timed practice exams, mistake tracking, and targeted study filters with keyboard navigation.
- **Audio Lessons & Dark/Light Mode:** Built-in audio review modules and zero-FOUC theme switching.
- **AI Study Companion:** Optional `@google/genai` integration for concept explanations and question breakdowns.

## Tech Stack

- **Framework:** Next.js 15, React 19, TypeScript 5
- **Styling:** Tailwind CSS 4, Lucide Icons
- **Media / AI:** Vercel Blob, Google GenAI SDK

## Local Development

```bash
npm install
npm run dev
```

Set required environment variables in `.env.local` (never commit `.env*` files).

## Related Open-Source Projects

Maintained by [Mert Kanmaz (@mrtknmz)](https://github.com/mrtknmz):
- **[Misto-der-Arzt](https://github.com/mrtknmz/misto-der-arzt)** — Emergency-department clinical workspace & radiology drafting platform
- **[Deutscher Kater](https://github.com/mrtknmz/deutsche-kater)** — Interactive CEFR B1/B2 German study platform
- **[Galanthus](https://github.com/mrtknmz/galanthus)** — Cross-platform media center (Web, Android TV, Cloudflare Workers)

## License

Licensed under the [MIT License](./LICENSE).
