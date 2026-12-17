const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.resolve(__dirname, '..');
const libDir = path.join(rootDir, 'lib');

function removeDtsJsFiles(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      removeDtsJsFiles(fullPath);
    } else if (entry.isFile() && /\.d\.js/.test(entry.name)) {
      fs.rmSync(fullPath, { force: true });
    }
  }
}

const mode = process.argv[2];

switch (mode) {
  case '--lib':
    fs.rmSync(libDir, { recursive: true, force: true });
    break;

  case '--debug-view':
    for (const target of ['commonjs', 'module', 'typescript']) {
      fs.rmSync(
        path.join(libDir, target, 'components', 'bottomSheetDebugView'),
        { recursive: true, force: true }
      );
    }
    break;

  case '--dts-js':
    removeDtsJsFiles(path.join(libDir, 'commonjs'));
    removeDtsJsFiles(path.join(libDir, 'module'));
    break;

  default:
    console.error(
      'Usage: node scripts/clean-lib.js <--lib|--debug-view|--dts-js>'
    );
    process.exit(1);
}
