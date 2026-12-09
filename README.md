# Airboard

Vite with React and TypeScript, Tailwind CSS v4, shadcn/ui using Base UI,
Storybook, Oxlint, and Oxfmt.

## Development

Use pnpm 12.18.0, pinned in `package.json`.

```sh
pnpm install
pnpm dev
```

The app runs at `http://localhost:5173`. Start Storybook separately:

```sh
pnpm storybook
```

Storybook runs at `http://localhost:6006`. Stories for UI components in
`src/components/ui/` are under `UI/`, with prop controls and generated docs.
They cover variants, disabled and invalid states, field compositions, and
controlled checkbox, switch, and number input examples.
Both the app and Storybook load `src/index.css`.
The default font is Barlow, loaded from Google Fonts through the shared stylesheet.

## Control and board windows

The main app is the control window. Click **Open board window**, move the popup
to a separate display, then press **F** or click **Toggle fullscreen** in the
board window.
The fullscreen button appears on hover or keyboard focus.
Allow pop-ups for the site if the browser blocks the board window.

Use **Rows** to set the board height from one to ten rows. The board starts at
four rows and twelve columns. **Send to board** accepts messages within the
current dimensions. **Clear board** animates back to blank cells. The sound
switch also updates the board; click or press a key in the board window once
to unlock audio.

Use the **Dark mode** switch to change the theme for both windows. Dark is the default.
The board receives the current theme when opened or reloaded.

The windows use a session-scoped `BroadcastChannel` through
`src/lib/useBoardSession.ts`. Control publishes dimensions, contents, sound, and theme;
the board requests the current state when opened or reloaded. Opening the board
again focuses the existing popup without navigating it. Each control tab gets
its session ID from session storage.

Messages update props on the existing `Board`, never its key or React root.
Content updates at unchanged dimensions keep cell reducers mounted, so new targets
received mid-flip take effect after the current flip finishes. Changing dimensions
resizes the grid without replacing the board's React root.

## Commands

```sh
pnpm lint
pnpm format
pnpm format:check
pnpm typecheck
pnpm build
pnpm build-storybook
```

Production output goes to `dist/` and `storybook-static/`.

## Deployment

Pushes to `main` publish the app to [GitHub Pages](https://fauxpar.se/airboard/).
The workflow builds `dist/` with the site's configured base path.

## Components

The `@/` alias points to `src/`. Add shadcn components with:

```sh
pnpm dlx shadcn@latest add input
```

UI components live in `src/components/ui/`, with stories alongside them.
Theme variables are in `src/index.css`. The app and Storybook default to dark.
Use the Theme button in Storybook's toolbar to switch between light and dark.
In the app, board state controls the `dark` class on `<html>` through the Dark mode switch.
Both themes set `color-scheme` so native controls match the selected palette.

Clip-path utilities come from `tailwindcss-clip-path`, imported in `src/index.css`.
Use classes such as `cp-circle-[50%]`, `cp-none`, or
`hover:cp-polygon-[0_0,100%_0,50%_100%]`.

The `Flap/Four` story scrubs `--rotate` manually. `Flap/Animated` animates that
registered angle from `0deg` to `-180deg` on the moving faces.
`Cell` cycles forward through `ALPHABET` whenever `contents` changes, wrapping
until it reaches the target. Each bottom flap animation-end callback advances
the reducer by one character. Target changes during a flip take effect after
that flip finishes; the initial character renders without animating.
The last flip sets `final` on both moving faces to use their finishing animation.

Cells synthesize a soft, filtered-noise shuffle for each flip using a shared Web
Audio context. The final flip adds quieter rustles timed to the bounce animation.
Audio starts after a click or keypress in the board's document, subject to browser
autoplay rules. Initial rendering is silent. Set `sound={false}` on `Cell` or
`Board` to mute, including pending impacts. The Board story includes a sound toggle.
