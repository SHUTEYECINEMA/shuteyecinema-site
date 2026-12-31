export const GET=({site})=>{
 const origin=site?.origin||'https://shuteyecinema.com';
 const base=import.meta.env.BASE_URL.replace(/\/?$/,'/');
 return new Response('User-agent: *\nAllow: /\nSitemap: '+new URL(base+'sitemap.xml',origin).href+'\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
};
