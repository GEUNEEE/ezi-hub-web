(async()=>{
const R=document.documentElement,ID=R.dataset.id,B=R.dataset.base,KK='ezihub_k';
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const k=await (await fetch(B+'k.json',{cache:'no-store'})).json();
async function imp(raw){return crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt'])}
async function open(key,buf){const u=new Uint8Array(buf);return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))}
async function page(key){
  const r=await fetch(B+'d/'+ID+'.bin',{cache:'no-store'});if(!r.ok)throw Error('nofile');
  const plain=await open(key,await r.arrayBuffer());
  const txt=await new Response(new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  document.open();document.write(txt);document.close();
  const io=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;const im=e.target;io.unobserve(im);
    try{const q=await fetch(B+'i/'+im.dataset.ei+'.bin');const p=await open(key,await q.arrayBuffer());im.src=URL.createObjectURL(new Blob([p],{type:'image/webp'}))}catch(x){}}),{rootMargin:'800px'});
  const scan=()=>document.querySelectorAll('img[data-ei]:not([data-w])').forEach(im=>{im.dataset.w=1;io.observe(im)});
  scan();setTimeout(scan,1500);
}
let saved=null;try{saved=localStorage.getItem(KK)}catch(e){}
if(saved){try{await page(await imp(b64(saved)));return}catch(e){if(String(e).includes('nofile')){document.body.textContent='페이지를 찾지 못했어요.';return}}}
document.body.innerHTML='<form style="max-width:320px;margin:15vh auto;font:16px system-ui,sans-serif"><h2 style="font-size:20px">대시보드 총괄 허브</h2><p>비밀번호를 넣어 주세요.</p><input type="password" autocomplete="current-password" style="width:100%;padding:10px;font-size:16px;box-sizing:border-box"><button style="margin-top:10px;width:100%;padding:10px;font-size:16px">열기</button><p id="m" style="color:#c33"></p></form>';
const f=document.querySelector('form');
f.onsubmit=async ev=>{ev.preventDefault();const m=document.getElementById('m');m.textContent='확인 중…';
  try{const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(f.querySelector('input').value.trim()),'PBKDF2',false,['deriveBits']);
    const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:b64(k.salt),iterations:k.iter,hash:'SHA-256'},base,256);
    await page(await imp(bits));
    try{localStorage.setItem(KK,btoa(String.fromCharCode(...new Uint8Array(bits))))}catch(e){}
  }catch(e){m.textContent='비밀번호가 맞지 않아요.'}};
})();
