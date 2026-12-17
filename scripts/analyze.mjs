/**
 * `npm run analyze` — a production build with the bundle analyzer on.
 *
 * A wrapper rather than `"analyze": "ANALYZE=1 next build"` because that syntax
 * is POSIX shell only: on Windows, cmd and PowerShell both read it as a command
 * named `ANALYZE=1` and fail. The usual fix is to add `cross-env`, which is a
 * dependency and a supply-chain surface for the sake of setting one variable.
 * Node can already do it in four lines.
 *
 * Writes treemaps to .next/analyze/ and opens them in a browser.
 */

import { spawn } from 'node:child_process';

const result = spawn('next', ['build'], {
  stdio: 'inherit',
  // `shell: true` so the platform resolves `next` from node_modules/.bin —
  // without it, Windows cannot execute the extensionless shim.
  shell: true,
  env: { ...process.env, ANALYZE: '1' },
});

result.on('exit', (code) => process.exit(code ?? 1));
