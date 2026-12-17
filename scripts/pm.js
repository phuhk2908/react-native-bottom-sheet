const { spawnSync } = require('node:child_process');
const path = require('node:path');

const BUILTIN_COMMANDS = new Set([
  'install',
  'i',
  'add',
  'remove',
  'rm',
  'uninstall',
  'run',
  'exec',
  'test',
  'start',
  'ci',
  'update',
  'up',
  'dlx',
  'x',
]);

function detectPackageManager() {
  const userAgent = process.env.npm_config_user_agent ?? '';
  if (userAgent.startsWith('pnpm/')) {
    return 'pnpm';
  }
  if (userAgent.startsWith('bun/')) {
    return 'bun';
  }
  if (userAgent.startsWith('yarn/')) {
    return 'yarn';
  }
  if (userAgent.startsWith('npm/')) {
    return 'npm';
  }
  return 'npm';
}

const rawArgs = process.argv.slice(2);
let cwd = path.resolve(__dirname, '..');

if (rawArgs[0] === '--cwd') {
  if (!rawArgs[1]) {
    console.error('Missing directory argument for --cwd');
    process.exit(1);
  }
  cwd = path.resolve(cwd, rawArgs[1]);
  rawArgs.splice(0, 2);
}

const pm = detectPackageManager();
const finalArgs =
  rawArgs.length === 0
    ? ['install']
    : BUILTIN_COMMANDS.has(rawArgs[0])
      ? rawArgs
      : ['run', ...rawArgs];

const result = spawnSync(pm, finalArgs, {
  cwd,
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.error) {
  console.error(result.error);
}

process.exit(result.status ?? 1);
