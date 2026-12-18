import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const heapMb = process.env.ANGULAR_BUILD_HEAP_MB ?? '512';

if (!/^[1-9]\d*$/.test(heapMb)) {
  console.error('ANGULAR_BUILD_HEAP_MB doit être un nombre entier positif.');
  process.exit(1);
}

const result = spawnSync(process.execPath, [
  `--max-old-space-size=${heapMb}`,
  require.resolve('@angular/cli/bin/ng.js'),
  'build',
  ...process.argv.slice(2)
], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NG_BUILD_MAX_WORKERS: process.env.NG_BUILD_MAX_WORKERS ?? '1',
    NG_BUILD_PARALLEL_TS: process.env.NG_BUILD_PARALLEL_TS ?? '0',
    GOMAXPROCS: process.env.GOMAXPROCS ?? '1'
  }
});

if (result.error) console.error(result.error.message);
process.exitCode = result.status ?? 1;
