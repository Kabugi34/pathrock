const { spawn } = require('node:child_process');
const { createServer } = require('./server.cjs');

const server = createServer();
server.on('error', error => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});

server.listen(4200, '127.0.0.1', () => {
  const cli = require.resolve('@playwright/test/cli');
  const runner = spawn(process.execPath, [cli, 'test', ...process.argv.slice(2)], { stdio: 'inherit' });

  runner.on('error', error => {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
    finish();
  });

  runner.on('exit', (code, signal) => {
    process.exitCode = code ?? (signal ? 1 : 0);
    finish();
  });
});

function finish() {
  server.closeAllConnections();
  server.close(() => process.exit(process.exitCode ?? 0));
}
