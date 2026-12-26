'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {spawn} = require('node:child_process');
const port = 8765;
const address = 'http://localhost:' + port + '/';
const html = fs.readFileSync(path.join(__dirname,'source/dist/VoltRush.html'));
const server = http.createServer((req,res)=>{
  if (!['localhost:8765','127.0.0.1:8765'].includes(req.headers.host)) return res.writeHead(403).end();
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end();
  if (req.url==='/favicon.ico') return res.writeHead(204).end();
  if (!['/','/VoltRush.html'].includes(req.url)) return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-VoltRush':'web-0.2'});
  res.end(html);
});
function openChrome(){
  console.log('VoltRush Racers: ' + address);
  if (process.platform !== 'win32' || process.argv.includes('--headless')) return;
  const exe = [process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA]
    .filter(Boolean).map(p=>path.join(p,'Google/Chrome/Application/chrome.exe')).find(p=>fs.existsSync(p));
  if (!exe) return console.log('Open the URL above in Chrome.');
  const chrome = spawn(exe,['--new-window',address],{detached:true,stdio:'ignore'});
  chrome.on('error',()=>console.log('Open the URL above in Chrome.'));
  chrome.unref();
}
server.on('error',e=>{
  if(e.code!=='EADDRINUSE') throw e;
  const fail=()=>{console.error('Port 8765 is busy. Close the other server and try again.');process.exitCode=1;};
  http.get('http://127.0.0.1:8765/',res=>{
    res.resume();
    if(res.headers['x-voltrush']==='web-0.2') openChrome(); else fail();
  }).on('error',fail).setTimeout(2000,function(){this.destroy()});
});
server.listen(port,'127.0.0.1',()=>{console.log('Keep this window open. Ctrl+C to stop.');openChrome()});
