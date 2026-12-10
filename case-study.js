(function(){
  const els=[...document.querySelectorAll('.rv')];
  const show=el=>el.classList.add('in');
  try{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:.08});els.forEach(el=>io.observe(el))}catch(e){}
  const sweep=()=>els.forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.95)show(el)});
  requestAnimationFrame(sweep);addEventListener('scroll',sweep,{passive:true});addEventListener('load',sweep);
  setTimeout(()=>els.forEach(show),1400);
})();
(function(){
  const bar=document.getElementById('prog');if(!bar)return;
  const sc=()=>document.scrollingElement||document.documentElement;
  const upd=()=>{const e=sc(),max=Math.max(1,e.scrollHeight-e.clientHeight);bar.style.width=Math.min(100,Math.max(0,((e.scrollTop||scrollY||0)/max)*100))+'%'};
  addEventListener('scroll',upd,{passive:true});document.addEventListener('scroll',upd,{passive:true,capture:true});
  addEventListener('resize',upd);addEventListener('load',upd);requestAnimationFrame(upd);upd();
})();

/* click-to-zoom lightbox for every figure image */
(function(){
  const imgs=[...document.querySelectorAll('figure img')];if(!imgs.length)return;
  const ov=document.createElement('div');ov.className='lightbox';
  ov.innerHTML='<button class="lb-close" aria-label="Close">&times;</button><img alt="" />';
  document.body.appendChild(ov);
  const big=ov.querySelector('img');let zoomed=false;
  const close=()=>{ov.classList.remove('open');zoomed=false;big.classList.remove('zoom');document.documentElement.style.overflow=''};
  const open=src=>{big.src=src;ov.classList.add('open');document.documentElement.style.overflow='hidden'};
  imgs.forEach(im=>{im.tabIndex=0;im.setAttribute('role','button');im.title='Click to zoom';
    im.addEventListener('click',()=>open(im.currentSrc||im.src));
    im.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(im.currentSrc||im.src)}});});
  ov.addEventListener('click',e=>{if(e.target===big){zoomed=!zoomed;big.classList.toggle('zoom',zoomed);return}close()});
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();
