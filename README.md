# nextjs-posts-feed

## Run

Requires Node.js 20.9+.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
npm run lint
npm run typecheck
npm run format
```

## Docker

Multi-stage build on the `standalone` output: the final image has only the
traced server files and runs as the unprivileged `node` user.

```bash
docker build -t nextjs-posts-feed .
docker run --rm -p 3000:3000 nextjs-posts-feed   # http://localhost:3000
```

The build prerenders pages, so it needs access to JSONPlaceholder. Build args:
`NODE_VERSION` (default `26-alpine`) and `JSONPLACEHOLDER_URL`. At runtime you
can set `PORT` and `JSONPLACEHOLDER_URL`. `output: "standalone"` is enabled only
when `NEXT_OUTPUT=standalone` (set in the Dockerfile), so `npm start` keeps
working locally.

`JSONPLACEHOLDER_URL` overrides the API base URL (useful for a local mock).
