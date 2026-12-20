import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

import {offerToOpen} from './open-browser.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..');
const meta=JSON.parse(await readFile(path.join(root,'app','app.json'),'utf8'));
// URLs mirror the repository layout, so the same paths work locally and on GitHub Pages.
const files=new Map([['/','index.html']]);
for(const file of ['index.html','sw.js','manifest.webmanifest','app/app.json',
 'app/src/js/app.mjs','app/src/js/tool.mjs','app/src/js/lib.mjs','app/src/js/boot.js','app/src/js/preferences.mjs','app/src/js/ui-copy.mjs','app/src/js/i18n.mjs','app/src/js/messages.mjs','app/src/js/drafts.mjs','app/src/js/pwa.mjs',
 'app/src/js/booking-entry.mjs','app/src/js/booking-editor.mjs','app/src/js/booking-model.mjs',
 'app/src/css/style.css','app/src/css/booking-editor.css','app/src/assets/icon.svg','app/src/assets/icon-192.png','app/src/assets/icon-512.png'])files.set('/'+file,file);
for(const file of meta.vendor??[])files.set('/app/vendor/'+file,'app/vendor/'+file);
export function createServer(){return http.createServer(async(req,res)=>{
 const port=req.socket.localPort;res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 if(![`127.0.0.1:${port}`,`localhost:${port}`].includes(req.headers.host)){res.writeHead(403);return res.end();}
 if(req.method!=='GET'){res.writeHead(405);return res.end();}
 let route;try{route=new URL(req.url,'http://localhost').pathname;}catch{res.writeHead(400);return res.end();}
 if(route==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({id:meta.id,version:'0.1.0'}));}
 const file=files.get(route);if(!file){res.writeHead(404);return res.end();}
 try{const data=await readFile(path.join(root,file));const ext=path.extname(file);res.writeHead(200,{'Content-Type':({'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'})[ext]??'application/octet-stream','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; frame-src blob:; worker-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});res.end(data);}catch{res.writeHead(500);res.end('Local asset unavailable');}
 });}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const port=Number(process.env.PORT??meta.port);if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid port');
 const server=createServer();server.on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port already in use; existing process preserved.':e.message);process.exitCode=1;});server.listen(port,'127.0.0.1',()=>{const url=`http://127.0.0.1:${port}`;console.log(`${meta.title}: ${url}`);console.log(offerToOpen(url)?'Press O to open it in your default browser, Ctrl+C to stop.':'Ctrl+C to stop.');});
 for(const signal of ['SIGTERM','SIGINT'])process.once(signal,()=>{server.close();server.closeIdleConnections();});
}
