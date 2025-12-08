# Repository Guidelines

## Project Structure & Module Organization
- Vite + React + TypeScript; entry `src/main.tsx` → `src/App.tsx`.
- Reusable UI lives in `src/components`; page sections in `src/layout` (Main, Gallery, Location, Guestbook, etc.).
- Content sits in `src/data.json`; optional Firebase hooks in `src/firebase.ts`; static assets in `src/assets` and `public/thumbnail.jpg`.
- Build output is `dist`; HTML shell/meta lives in `index.html`.
- Path aliases are set in `tsconfig.json` (e.g., `@/components/Button.tsx`); prefer aliases over deep relative paths.

## Build, Test, and Development Commands
- `npm run dev` — start Vite with hot reload.
- `npm run build` — type-check then emit production assets to `dist`.
- `npm run preview` — serve the built bundle locally.
- `npm run lint` — ESLint for TS/React with unused-disable checks.
- No automated tests yet; rely on lint + manual checks below.

## Coding Style & Naming Conventions
- Strict TS; avoid `any`, keep props/JSON types explicit, and favor functional components with hooks.
- Prettier/ESLint defaults: 2-space indent, semicolons, single quotes; do not hand-format around them.
- Components and Emotion exports use `PascalCase`; hooks/utilities use `camelCase`.
- Import order: external → aliases (`@/...`) → relative. Use Emotion (`@emotion/styled` or `css`) and keep shared styles in `src/index.css` or scoped files.

## Testing Guidelines
- Run `npm run lint`, then manually verify hero, gallery swipe/zoom, map load (Kakao), account section, and guestbook/likes when Firebase is set.
- Use `npm run preview` for production-like checks and to catch asset path issues.
- After changing data or images, confirm responsive layout and that lazy-loaded assets resolve.

## Commit & Pull Request Guidelines
- Use conventional-style prefixes seen in history (`feat:`, `fix:`, `chore:`, `docs:`); keep messages short and imperative.
- PRs should include a summary, linked issue when relevant, and before/after screenshots or GIFs for UI changes.
- Note env/config updates in the PR body (e.g., new Kakao/Firebase keys or asset imports).

## Security & Configuration Tips
- Copy `.env.sample` to `.env`; set `VITE_APP_KAKAOMAP_JAVASCRIPT_KEY` and Firebase keys locally only. Never commit secrets.
- Optimize images before adding to `src/assets`/`public`; register new gallery items in `src/layout/Gallery/Images.ts`.
- When enabling Firebase, restrict API keys in the console and align rules with guestbook/likes usage.


## 비고
- 모든 답변과 주석처리는 한글로 부탁드립니다.
- 구현 전에 불명확한 부분이 있으면 clarifying questions로 먼저 확인해 주세요.