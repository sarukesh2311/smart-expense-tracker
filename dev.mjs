import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const backend = spawn(
  process.execPath,
  [path.join(__dirname, 'backend', 'node_modules', 'nodemon', 'bin', 'nodemon.js'), 'src/server.js'],
  {
    cwd: path.join(__dirname, 'backend'),
    stdio: 'inherit'
  }
);

let frontend = null;

const shutdown = (code = 0) => {
  if (frontend && !frontend.killed) frontend.kill();
  if (backend && !backend.killed) backend.kill();
  process.exit(code);
};

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

backend.on('exit', (code) => {
  if (code !== 0 && code !== null) {
    console.error(`[dev] Backend exited with code ${code}`);
    shutdown(code);
  }
});

// Give the backend a moment to bind port 5000 before Vite starts proxying
setTimeout(() => {
  frontend = spawn(
    process.execPath,
    [path.join(__dirname, 'node_modules', 'vite', 'bin', 'vite.js')],
    {
      cwd: __dirname,
      stdio: 'inherit'
    }
  );
  frontend.on('exit', (code) => {
    shutdown(code ?? 0);
  });
}, 1200);
