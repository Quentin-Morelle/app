// Incrémente V quand tu changes les images ou le jeu, pour forcer la mise à jour du cache
const V="gm-v4",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{
 const c=await caches.open(V);await c.addAll(SHELL);
 try{
  const r=await fetch("images/list.json",{cache:"no-cache"});await c.put("images/list.json",r.clone());
  const j=await r.json(),f=(j.files||j).map(x=>"images/"+x);
  for(let i=0;i<f.length;i+=40)await Promise.allSettled(f.slice(i,i+40).map(u=>c.add(u)));
 }catch(_){}
 self.skipWaiting();
})())});
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==V)await caches.delete(k);
 await clients.claim();
})()));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith((async()=>{
  const u=new URL(e.request.url),c=await caches.open(V),hit=await c.match(e.request,{ignoreSearch:true});
  const img=u.pathname.includes("/images/")&&!u.pathname.endsWith("list.json");
  if(img&&hit)return hit;
  try{const r=await fetch(img?e.request:u.href,{cache:img?"default":"no-cache"});if(r.ok)c.put(e.request,r.clone());return r}
  catch(_){return hit||Response.error()}
 })());
});
