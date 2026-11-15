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
Theme variables are in `src/index.css`; add the `dark` class to the root
element to use the dark palette.
