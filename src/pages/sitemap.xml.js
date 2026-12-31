import fs from 'node:fs';
export const GET=({site})=>{
 const paths=JSON.parse(fs.readFileSync('src/routes.json','utf8'));
 const origin=site?.origin||'https://shuteyecinema.com';
 const base=import.meta.env.BASE_URL.replace(/\/?$/,'/');
 const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const body=paths.map(p=>'<url><loc>'+escape(new URL(base+p.split('/').map(encodeURIComponent).join('/')+(p?'/':''),origin).href)+'</loc></url>').join('\n');
 return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+body+'\n</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
};
