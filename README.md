# EzDeploy React smoke test

A minimal public Vite + React application for validating EzDeploy's complete static deployment flow.

## Build contract

- Install: `npm ci`
- Build: `npm run build`
- Static output: `dist`

## Run locally

```bash
npm install
npm run dev
```

The deployed page includes one interaction check so a test confirms both static asset delivery and React hydration.
