function line(){
  const t=document.getElementById('timeline'),r=t.getBoundingClientRect(),mid=innerHeight*.6;
  const h=Math.max(0,Math.min(r.height,mid-r.top));
  document.getElementById('fill').style.height=h+'px';
  t.querySelectorAll('article').forEach(a=>a.classList.toggle('on',a.offsetTop+40<=h));
}
addEventListener('scroll',line,{passive:true});addEventListener('resize',line);line();
document.getElementById('form').onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  location.href='mailto:name@example.com?subject='+encodeURIComponent('Message from '+f.get('nama'))+'&body='+encodeURIComponent(f.get('pesan')+'\n\n'+f.get('nama')+' ('+f.get('email')+')');
  document.getElementById('status').textContent='If your email app does not open, please send a message to name@example.com.';
};
document.getElementById('mode').onclick=()=>document.documentElement.classList.toggle('dark');
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)e.target.style.setProperty('--y',e.boundingClientRect.top<0?'-50px':'50px');
  e.target.classList.toggle('show',e.isIntersecting);
}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// menu aktif ikut posisi scroll
const nav=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));
}),{rootMargin:'-50% 0px -50% 0px'});
document.querySelectorAll('section').forEach(s=>nav.observe(s));
// efek ngetik
const roles=['Photographer','Videographer','Learning Web Development'];let r=0,i=0,d=1;
(function type(){
  const t=roles[r];i+=d;
  document.getElementById('role').textContent=t.slice(0,i);
  let wait=d>0?90:45;
  if(i===t.length){d=-1;wait=1400}else if(i===0){d=1;r=(r+1)%roles.length}
  setTimeout(type,wait);
})();
