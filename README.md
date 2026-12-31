# Simple Todo — React Native

A minimal, cross-platform todo list application built with [React Native](https://reactnative.dev/), [Expo](https://expo.dev/), and [Expo Router](https://docs.expo.dev/router/introduction/). Add tasks, mark them as done, and delete them — on iOS, Android, and the web, from a single TypeScript codebase.

## Features

- Add new tasks from an input field in the header
- Live clock that updates every second; each task shows its creation time
- Mark a task as **Done** (with a completion timestamp) and toggle it back to **Undone**
- Delete tasks individually (task numbers are never reused)
- Empty tasks are rejected; press Enter or **Add** to submit
- Automatic light/dark theme support via the device color scheme
- Runs on iOS, Android, and the web from a single codebase

## Design

The empty list, then the list with tasks, on each screen size.

<p align="center">
  <img src="docs/screenshots/responsive.jpg" alt="Simple Todo on desktop, tablet and phone" width="100%">
</p>

### Desktop

<p align="center">
  <img src="docs/screenshots/desktop-1.jpg" alt="Simple Todo, desktop: Empty list" width="32%">
  <img src="docs/screenshots/desktop-2.jpg" alt="Simple Todo, desktop: Tasks" width="32%">
  <img src="docs/screenshots/desktop-3.jpg" alt="Simple Todo, desktop: More tasks" width="32%">
</p>

### Tablet

<p align="center">
  <img src="docs/screenshots/tablet-1.jpg" alt="Simple Todo, tablet: Empty list" width="24%">
  <img src="docs/screenshots/tablet-2.jpg" alt="Simple Todo, tablet: Tasks" width="24%">
  <img src="docs/screenshots/tablet-3.jpg" alt="Simple Todo, tablet: More tasks" width="24%">
</p>

### Mobile

<p align="center">
  <img src="docs/screenshots/mobile-1.jpg" alt="Simple Todo, mobile: Empty list" width="19%">
  <img src="docs/screenshots/mobile-2.jpg" alt="Simple Todo, mobile: Tasks" width="19%">
  <img src="docs/screenshots/mobile-3.jpg" alt="Simple Todo, mobile: More tasks" width="19%">
</p>

## Tech Stack

- **[Expo](https://expo.dev/) ~54** with the New Architecture enabled
- **React Native 0.81** + **React 19**
- **[Expo Router](https://docs.expo.dev/router/introduction/) v6** for file-based routing with typed routes
- **TypeScript** in strict mode with `@/*` path aliases
- **ESLint** with `eslint-config-expo`
- **Jest** (`jest-expo`) + **React Native Testing Library**

## Project Structure

```
.
├── app/
│   ├── _layout.tsx         # Root layout: theme provider, status bar, Stack
│   └── index.tsx           # Home screen: FlatList of tasks
├── components/
│   ├── clock.tsx           # Live clock (only this re-renders every second)
│   ├── header.tsx          # Clock + new-task input + Add button
│   ├── task.tsx            # One task row with Done / Delete actions
│   └── ui/button.tsx       # Reusable Pressable button
├── constants/theme.ts      # Light/dark palette
├── hooks/
│   ├── use-color-scheme*.ts # Device color scheme (web-safe variant)
│   ├── use-now.ts          # Ticking current time
│   ├── use-palette.ts      # Palette for the active color scheme
│   └── use-tasks.ts        # Task state (useReducer over lib/tasks)
├── lib/tasks.ts            # Pure task reducer + date formatting
├── __tests__/              # Jest tests
├── app.json
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (bundled with Node) — or yarn/pnpm/bun if you prefer
- [Expo Go](https://expo.dev/go) on a physical device, or an iOS simulator / Android emulator for local testing

### Installation

```bash
git clone https://github.com/YohannDCz/simpletodo-reactnative.git
cd simpletodo-reactnative
npm install
```

### Run the app

Start the Expo dev server:

```bash
npx expo start
```

From the dev server output you can open the app in:

- [Expo Go](https://expo.dev/go) — scan the QR code with your device
- An [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- An [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- A [development build](https://docs.expo.dev/develop/development-builds/introduction/)

Or use the platform-specific shortcuts:

```bash
npm run ios       # Open in iOS simulator
npm run android   # Open in Android emulator
npm run web       # Open in the browser
```

## Available Scripts

| Script                  | Description                                        |
| ----------------------- | -------------------------------------------------- |
| `npm run start`         | Start the Expo development server                  |
| `npm run ios`           | Launch the app in the iOS simulator                |
| `npm run android`       | Launch the app in the Android emulator             |
| `npm run web`           | Launch the app in a web browser                    |
| `npm run lint`          | Run ESLint via `expo lint`                         |
| `npm run typecheck`     | Type-check with `tsc --noEmit`                     |
| `npm test`              | Run the Jest test suite                            |

## How It Works

`app/_layout.tsx` wraps the app in a React Navigation `ThemeProvider` that follows the device color scheme and renders a headerless `Stack`.

All task logic lives in `lib/tasks.ts` as a pure reducer (`add`, `toggle`, `delete`), which makes it easy to test. `hooks/use-tasks.ts` wires it to `useReducer` and exposes stable `addTask`, `toggleTask` and `deleteTask` callbacks. The home screen renders the tasks in a `FlatList`, and each row is memoised, so the list doesn't re-render when the clock ticks.

Each task stores its `id`, a sequential `number`, its `text`, `createdAt`, and `doneAt` (null while open).

> **Note:** Tasks are kept in memory only. They are not persisted across app restarts.

## Customization

- **Colors**: edit `constants/theme.ts`.
- **Icons & splash screen**: replace the images under `assets/images/` and update `app.json`.

## Testing & builds

```bash
npm test                          # 14 Jest tests (reducer + home screen)
npm run typecheck                 # TypeScript strict mode
npm run lint                      # ESLint
npx expo export --platform all    # Production JS bundles for iOS, Android and web
```

GitHub Actions (`.github/workflows/ci.yml`) runs lint, type check and tests on every push to `main` and on every pull request.

## Changelog

### 2026-12-15: cleanup, bug fixes and tests

**Bugs fixed**
- The done state lived in each row component instead of in the task data.
- Task numbers were `tasks.length + 1`, so they repeated after a delete. They now always increase.
- The task time was always shown as "PM" and depended on the date format. It now uses the device locale.
- The input kept its text after adding a task (it wasn't a controlled input).
- Empty or whitespace-only tasks could be added.
- In dark mode the clock and input text were black on a near-black background.
- Long lists didn't scroll.
- The static web build threw a React hydration error caused by the clock.
- The root layout pointed at a `(tabs)` route that doesn't exist.

**Refactor & performance**
- Task logic moved into a pure reducer (`lib/tasks.ts`) used through a `useTasks` hook.
- Tasks render in a `FlatList` with memoised rows. The clock is its own component, so only it re-renders every second.
- Added a safe-area wrapper, a status bar, accessible `Pressable` buttons, submit on Enter, an empty state and a done-task strikethrough.
- Light and dark palettes in `constants/theme.ts`, applied everywhere.

**Cleanup**
- Removed 9 unused dependencies (bottom tabs, navigation elements, haptics, image, symbols, web browser, reanimated, worklets, gesture handler), the starter React logos and the `reset-project` script.
- Renamed the app from "artem5" to "Simple Todo" and added a `.gitignore`.

**Tests & CI**
- Added Jest (`jest-expo`) and React Native Testing Library with 14 tests.
- Added `typecheck` and `test` scripts and a CI workflow.

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction/)
- [React Native documentation](https://reactnative.dev/docs/getting-started)
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/)
