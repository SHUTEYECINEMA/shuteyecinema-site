(async function(){
 const f=document.querySelector('#sec-search'),status=document.querySelector('#sec-status'),list=document.querySelector('#sec-results');
 const q=new URLSearchParams(location.search).get('s')||'';
 f.elements.s.value=q;
 if(!q)return;
 status.textContent='Searching…';
 try{
 const root=new URL('..',document.currentScript?.src||location.href);
 const data=await fetch(new URL('theme/search.json',root)).then(r=>r.json());
 const words=q.toLocaleLowerCase().normalize('NFKC').trim().split(/\s+/);
 const results=data.filter(p=>words.every(w=>(p.title+' '+p.text).toLocaleLowerCase().normalize('NFKC').includes(w)));
 status.textContent=results.length+' results';
 for(const item of results){const a=document.createElement('a');a.href=new URL(item.path.split('/').map(encodeURIComponent).join('/')+'/',root).href;a.textContent=item.title;const li=document.createElement('li');li.append(a);list.append(li);}
 }catch(e){status.textContent='Search is unavailable.';}
})();
