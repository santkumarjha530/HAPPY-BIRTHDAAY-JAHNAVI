// MUSIC: gaana saare pages me chalta rahe
const audio=document.getElementById('bg-music');
const musicBtn=document.getElementById('music-btn');
if(audio){
  audio.currentTime=parseFloat(sessionStorage.getItem('t')||0);
  if(sessionStorage.getItem('playing')==='1'){
    audio.play().catch(()=>{
      // Browser ne autoplay roka: pehle click/touch par music chalu
      const resume=()=>{audio.play();musicBtn.textContent='🔊 Music';};
      document.addEventListener('click',resume,{once:true});
      document.addEventListener('touchstart',resume,{once:true});
    });
  }
  audio.addEventListener('error',()=>{console.log('Music file nahi mili: music/song.mp3 check karo');musicBtn.textContent='❌ Song nahi mila';});
  setInterval(()=>sessionStorage.setItem('t',audio.currentTime),500);
  musicBtn.onclick=()=>{
    if(audio.paused){audio.play();sessionStorage.setItem('playing','1');musicBtn.textContent='🔊 Music';}
    else{audio.pause();sessionStorage.setItem('playing','0');musicBtn.textContent='🔇 Music';}
  };
  if(sessionStorage.getItem('playing')!=='1')musicBtn.textContent='🔇 Music';
}
// Welcome button: music start + next page
const openBtn=document.getElementById('open-btn');
if(openBtn){openBtn.onclick=()=>{sessionStorage.setItem('playing','1');audio.play().catch(()=>{});setTimeout(()=>location.href='letter.html',300);};}
// Falling hearts
function hearts(n){for(let i=0;i<n;i++){const h=document.createElement('div');h.className='heart';h.textContent=['❤️','💖','🎈','✨'][i%4];h.style.left=Math.random()*100+'vw';h.style.fontSize=(16+Math.random()*20)+'px';h.style.animationDuration=(3+Math.random()*4)+'s';h.style.animationDelay=Math.random()*2+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),9000);}}
if(document.body.dataset.hearts)hearts(25);
// Birthday surprise: cake candle
const cakeBtn=document.getElementById('cake-btn');
if(cakeBtn){cakeBtn.onclick=()=>{document.getElementById('cake').textContent='🎂';document.getElementById('cake-msg').classList.remove('hidden');cakeBtn.classList.add('hidden');document.getElementById('next-btn').classList.remove('hidden');hearts(40);};}
// Last surprise reveal
const revealBtn=document.getElementById('reveal-btn');
if(revealBtn){revealBtn.onclick=()=>{document.getElementById('secret').classList.remove('hidden');revealBtn.classList.add('hidden');hearts(60);};}

// ===== Extras =====
// Sparkle trail (mouse / touch)
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
  let last=0;
  const sp=e=>{const t=e.touches?e.touches[0]:e;const n=Date.now();if(n-last<60)return;last=n;
    const s=document.createElement('span');s.className='spark';s.textContent=['✨','💖','⭐'][Math.floor(Math.random()*3)];
    s.style.left=t.clientX+'px';s.style.top=t.clientY+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),900);};
  addEventListener('mousemove',sp);addEventListener('touchmove',sp,{passive:true});
}
// Photo lightbox: photo par click = badi dikhegi
document.querySelectorAll('.gallery img').forEach(img=>{
  img.onclick=()=>{const lb=document.createElement('div');lb.id='lightbox';lb.innerHTML='<img src="'+img.src+'" alt="">';lb.onclick=()=>lb.remove();document.body.appendChild(lb);};
});
// Typewriter: letter apne aap type hoti hai
function typeIn(box){
  const ps=[...box.querySelectorAll('p')];const texts=ps.map(p=>p.textContent);ps.forEach(p=>p.textContent='');
  let i=0;
  (function next(){
    if(i>=ps.length)return;const p=ps[i],t=texts[i];let j=0;p.classList.add('cursor');
    const id=setInterval(()=>{p.textContent=t.slice(0,++j);if(j>=t.length){clearInterval(id);p.classList.remove('cursor');i++;setTimeout(next,350);}},35);
  })();
}
if(document.body.dataset.type)typeIn(document.querySelector('.letter'));
if(revealBtn)revealBtn.addEventListener('click',()=>typeIn(document.getElementById('secret')));