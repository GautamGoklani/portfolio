// Build an isolated snapshot so another Next build cannot invalidate the
// stylesheets or chunks being served to an open preview tab.
import { mkdtemp, cp, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const dir = await mkdtemp(join(tmpdir(), 'portfolio-preview-'));
for (const file of ['public','src','next.config.ts','tsconfig.json','package.json','package-lock.json','eslint.config.mjs','next-env.d.ts']) {
  await cp(file, join(dir,file), {recursive:true});
}
await symlink(resolve('node_modules'),join(dir,'node_modules'),'junction');
const next = resolve('node_modules/next/dist/bin/next');
const build = spawnSync(process.execPath,[next,'build'],{cwd:dir,stdio:'inherit'});
if (build.status !== 0) process.exit(build.status ?? 1);
console.log('Preview built in', dir);
const port = process.env.PORT || '3266';
const server = spawnSync(process.execPath,[next,'start','-H','127.0.0.1','-p',port],{cwd:dir,stdio:'inherit'});
process.exitCode = server.status ?? 1;
