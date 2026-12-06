const fs = require('node:fs');
const app = fs.readFileSync('app.js', 'utf8');
const worker = fs.readFileSync('worker.js', 'utf8');
const embedded = worker.replace("importScripts('app.js');", () => app);
fs.writeFileSync('worker-local.js', 'const workerSource099=' + JSON.stringify(embedded) + ';\n');
