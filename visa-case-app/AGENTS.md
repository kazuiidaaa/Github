# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Before writing code that uses a Next.js API, check the documentation for the version in `package.json` with Context7 (library `/vercel/next.js`), or the official docs at https://nextjs.org/docs if Context7 is unavailable. Do not read `node_modules/` (denied by the permission settings). Heed deprecation notices.

`agentRules: false` in `next.config.ts` keeps `next dev` from adding the generated block back.
