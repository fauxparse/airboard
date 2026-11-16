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

Storybook runs at `http://localhost:6006`. The shadcn button stories are under
`UI/Button`. Both the app and Storybook load `src/index.css`.
The default font is Barlow, loaded from Google Fonts through the shared stylesheet.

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

## Components

The `@/` alias points to `src/`. Add shadcn components with:

```sh
pnpm dlx shadcn@latest add input
```

UI components live in `src/components/ui/`, with stories alongside them.
Theme variables are in `src/index.css`. The app and Storybook default to dark.
Use the Theme button in Storybook's toolbar to switch between light and dark.
In the app, the `dark` class on `<html>` selects dark mode; remove it for light mode.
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
