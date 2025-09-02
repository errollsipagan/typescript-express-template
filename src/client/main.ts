// src/client/main.ts
const el = document.getElementById('app');

function now(): string {
  return new Date().toLocaleString();
}

if (el) {
  el.textContent = `Hello from browser TypeScript — ${now()}`;
  // hot behavior in dev: reloading, etc. You can expand this.
}

console.log('browser ts loaded');
