# Tripnest

Tripnest is a taxi booking and scheduling app that connects local passengers with local drivers. Passengers will be able to find nearby drivers, book rides instantly, and schedule trips for later.

> **Status: early prototype.** The screens use placeholder content and mock data. There is no backend, real login, map, or payment yet. Nothing in this repository should be treated as production-ready.

## What exists so far

- Expo project with TypeScript and Expo Router (file-based routing)
- Navigation: a tab area for the main app and a separate group for login and sign-up
- Login and sign-up screens (form state and basic validation only, not connected to any account system)
- Passenger home screen layout with a placeholder in place of the map
- Shared theme (colors and spacing) and reusable `Button` and `TextField` components

## What is planned

Built in milestones. See the project plan for details.

1. Project foundations
2. UI development (passenger and driver screens, mock data)
3. Backend with Supabase (database, authentication, role-based access, Row Level Security)
4. Booking system and maps
5. Scheduling and real-time driver tracking
6. Payments and push notifications
7. Testing and security review
8. Launch preparation and a controlled pilot

## Tech stack

- [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/)
- Planned: Supabase (PostgreSQL, Auth, Realtime, Edge Functions), Google Maps or Mapbox, Expo Notifications

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS). Check with `node --version`
- [Git](https://git-scm.com/). Check with `git --version`
- A code editor such as [VS Code](https://code.visualstudio.com/)
- A phone with the **Expo Go** app installed (Play Store on Android, App Store on iOS)
- Your phone and your computer on the **same Wi-Fi network**

## Setup

```bash
# 1. Get the code
git clone https://github.com/YOUR-USERNAME/tripnest.git
cd tripnest

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

When the server starts, a QR code appears in the terminal.

## Running the app with Expo Go

**Expo Go** is a free app that runs your project on a real phone while you develop, with no build step.

1. Install **Expo Go** on your phone.
2. Run `npx expo start` on your computer.
3. Connect the phone:
   - **Android:** open Expo Go and choose **Scan QR code**.
   - **iOS:** scan the QR code with the Camera app, then tap the link that appears.
4. Wait for the first load, which can take a minute.
5. Edit a file and save it. The app updates on your phone within a second or two. This is called **Fast Refresh**.

### Useful keys in the terminal

| Key | Action |
|---|---|
| `r` | Reload the app |
| `a` | Open on an Android emulator (if you have one set up) |
| `Ctrl + C` | Stop the server |

## Project structure

```
src/
  app/                 Screens. Each file becomes a route (Expo Router)
    _layout.tsx        Root layout (a Stack holding the two groups below)
    (tabs)/            Main app screens, shown in a tab bar
      _layout.tsx
      index.tsx        Passenger home
      explore.tsx      Template demo screen (placeholder)
    (auth)/            Logged-out screens
      _layout.tsx
      login.tsx
      signup.tsx
  components/          Reusable UI (Button, TextField, tab bar, ...)
constants/
  theme.ts             Colors (Brand), Spacing and other design tokens
assets/                Images and icons
```

Folders in parentheses, like `(tabs)` and `(auth)`, group screens without changing the URL. For example, the login screen is at `/login`.

## Design tokens

Colors and spacing live in `constants/theme.ts`. Use those values instead of typing hex codes in screens, so a design change is a one-line edit.

```ts
import { Brand, Spacing } from '@/constants/theme';
```

The `@/` prefix means "from the project root", so imports work the same from any folder.

## Troubleshooting

| Problem | Things to try |
|---|---|
| Phone can't connect after scanning | Confirm both devices are on the same Wi-Fi. Some public or guest networks block device-to-device traffic. Try `npx expo start --tunnel` (it may ask to install an extra package). |
| Old code keeps showing | Stop the server and run `npx expo start -c` to clear the cache. |
| `Unable to resolve "@/..."` | A file you import doesn't exist at that path. Check the file name, and whether it was deleted or moved. |
| Red error screen after an edit | Read the first line of the message. It usually names the file and line. Fix it, save, and the app recovers. |
| Warning about a missing route | Each route group folder needs a `_layout.tsx` file. |
| Weird dependency errors after pulling changes | Run `npm install` again. |

## Environment variables and secrets

There is no backend yet, so no secrets exist. When Supabase is added:

- Keys will live in a `.env` file that is **never committed** (it must be listed in `.gitignore`).
- Only the public (anon) Supabase key may be used in the mobile app. The service-role key must **never** appear in the app or the repository.

## Contributing and workflow

- Commit after each meaningful step with a clear message.
- Keep reusable pieces in `src/components` and keep business logic out of presentation components where possible.
- Don't describe a feature as finished if it only uses mock data.

## License

Not yet decided. All rights reserved for now.
