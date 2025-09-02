# Express Typescript App
Basic express typescript app template

## How to run

### Development (fast on-demand TS -> JS for browser):

```sh
npm install
```

```sh
npm run dev
```

Open http://localhost:3000/ — the HTML requests /main.ts, server compiles src/client/main.ts with esbuild and returns JS.

### Production build + run:

```sh
NODE_ENV=production npm run build
```

This runs build:client (esbuild bundles to public/dist) and build:server (tsc compiles src/server to dist/server).

Edit public/index.html to reference /dist/main.js (or generate a versioned html during your build).

```sh
NODE_ENV=production npm start
```