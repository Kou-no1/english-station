/* Print the self-contained HTML editions to PDF. Set CHROME_PATH to an installed Chromium/Chrome. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const chromePath = process.env.CHROME_PATH || (process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : '/usr/bin/chromium');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'station-print-'));
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const chrome = spawn(chromePath, ['--headless=new','--no-first-run','--disable-extensions','--disable-background-networking','--remote-debugging-port=0',`--user-data-dir=${profile}`,'about:blank'], { stdio:['ignore','ignore','pipe'] });
let stderr = '', launchError, socket, call;
chrome.on('error', error => { launchError = error; });
chrome.stderr.on('data', chunk => { stderr = (stderr + String(chunk)).slice(-3000); });
try {
  let port;
  for (let attempt=0; attempt<100; attempt++) {
    if (launchError || chrome.exitCode !== null) break;
    try { port = fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0].trim(); } catch {}
    if (port) break;
    await delay(100);
  }
  if (!port) throw new Error(`Chrome did not start. Set CHROME_PATH. ${launchError?.message || stderr}`);
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method:'PUT' })).json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve,reject) => { socket.addEventListener('open',resolve,{once:true}); socket.addEventListener('error',reject,{once:true}); });
  let nextId = 0;
  const pending = new Map();
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    const request = pending.get(message.id);
    if (!request) return;
    clearTimeout(request.timer); pending.delete(message.id);
    message.error ? request.reject(new Error(message.error.message)) : request.resolve(message.result);
  });
  call = (method, params={}) => new Promise((resolve,reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => { pending.delete(id); reject(new Error(`Timeout: ${method}`)); }, 30000);
    pending.set(id,{resolve,reject,timer}); socket.send(JSON.stringify({id,method,params}));
  });
  await call('Page.enable'); await call('Runtime.enable');
  for (const name of ['teacher-pack','family-cards']) {
    const source = new URL(name + '.html', import.meta.url);
    await call('Page.navigate',{url:source.href});
    let ready = false;
    for (let attempt=0; attempt<100; attempt++) {
      const state = await call('Runtime.evaluate',{expression:'document.readyState === "complete" && Array.from(document.images).every(image => image.complete && image.naturalWidth > 0)',returnByValue:true});
      if (state.result.value) { ready = true; break; }
      await delay(50);
    }
    if (!ready) throw new Error(name + ': document or QR images did not load');
    await call('Runtime.evaluate',{expression:'document.fonts.ready.then(() => true)',returnByValue:true,awaitPromise:true});
    const output = await call('Page.printToPDF',{
      preferCSSPageSize:true, printBackground:true, displayHeaderFooter:true,
      headerTemplate:'<span></span>',
      footerTemplate:'<div style="font-family:Arial,sans-serif;font-size:8px;color:#4c635f;width:100%;text-align:center">English Station / A37 - <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      generateTaggedPDF:true
    });
    const buffer = Buffer.from(output.data,'base64');
    fs.writeFileSync(new URL(name + '.pdf', import.meta.url), buffer);
    console.log(`${name}.pdf: ${buffer.length} bytes`);
  }
} finally {
  socket?.close();
  if (chrome.exitCode === null) chrome.kill();
  await delay(150);
  fs.rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100});
}
