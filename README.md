# Design System

Turborepo monorepo for a React component library.

## Structure

```txt
apps/
  docs/          # dumi documentation site
  playground/    # Vite React app for real usage testing

packages/
  ui/            # React component library
  typescript-config/
```

## First Goal

```txt
packages/ui writes Button
apps/playground consumes Button like a real app
apps/docs documents Button with dumi
turbo runs dev/build/typecheck/lint across the workspace
```
