import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nodeOptions = process.env.NODE_OPTIONS || '--max-old-space-size=3072';

const result = spawnSync(process.execPath, [
  require.resolve('@angular/cli/bin/ng.js'),
  'build',
  ...process.argv.slice(2)
], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_OPTIONS: nodeOptions,
    NG_BUILD_MAX_WORKERS: process.env.NG_BUILD_MAX_WORKERS ?? '1',
    NG_BUILD_PARALLEL_TS: process.env.NG_BUILD_PARALLEL_TS ?? '0',
    GOMAXPROCS: process.env.GOMAXPROCS ?? '1'
  }
});

if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
