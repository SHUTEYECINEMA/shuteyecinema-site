import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('dist');
const base=(process.env.BASE_PATH||'/').replace(/\/?$/,'/');
const manifest=JSON.parse(fs.readFileSync('src/routes.json','utf8'));
const failures=[];
let checked=0;
for(const route of [...manifest,'search']){
 const rel=route?route+'/index.html':'index.html';
 const f=path.join(root,rel);
 if(!fs.existsSync(f)){failures.push('Missing page '+rel);continue}
 const source=fs.readFileSync(f,'utf8');
 if(source.includes('__SEC_ROOT__'))failures.push('Unresolved root variable '+rel);
 for(const m of source.matchAll(/\s(?:href|src|poster|action)\s*=\s*["']([^"']+)["']/gi)){
  const raw=m[1].replaceAll('&amp;','&').split(/[?#]/)[0];
  if(!raw||/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw))continue;
  let target;
  try{target=decodeURIComponent(raw.startsWith('/') ? raw.startsWith(base) ? raw.slice(base.length) : raw.slice(1) : path.posix.join(path.posix.dirname(rel),raw));}catch{continue}
  const local=path.resolve(root,target);if(local!==root&&!local.startsWith(root+path.sep))continue;
  if(!fs.existsSync(local)&&!fs.existsSync(path.join(local,'index.html')))failures.push(rel+' -> '+raw);
  checked++;
 }
}
console.log('Checked',manifest.length+1,'routes and',checked,'local references; unresolved:',failures.length);
for(const f of failures.slice(0,40))console.error(f);
if(failures.length)process.exitCode=1;
