// 1) Gubbare (balloons) upar udte hain
const colors=['#e8537a','#f6c177','#6ec1e4','#9be37e','#c58bf2','#ff8a5c'];
function balloon(){
  const b=document.createElement('div');b.className='balloon';
  b.style.left=Math.random()*95+'vw';
  b.style.background=colors[Math.floor(Math.random()*colors.length)];
  b.style.animationDuration=(6+Math.random()*5)+'s';
  b.style.setProperty('--sway',(Math.random()*80-40)+'px');
  document.body.appendChild(b);
  setTimeout(()=>b.remove(),12000);
}
const balloonTimer=setInterval(balloon,350);
for(let i=0;i<10;i++)balloon();

// 2) Cracker / confetti blast
const cv=document.getElementById('confetti'),ctx=cv.getContext('2d');
function resize(){cv.width=innerWidth;cv.height=innerHeight}
resize();addEventListener('resize',resize);
let parts=[];
function burst(x,y){
  for(let i=0;i<90;i++){
    const a=Math.random()*Math.PI*2,s=3+Math.random()*7;
    parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3,g:.12,life:90+Math.random()*40,c:colors[i%colors.length],r:3+Math.random()*4});
  }
}
function loop(){
  ctx.clearRect(0,0,cv.width,cv.height);
  parts=parts.filter(p=>p.life>0);
  parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.life--;ctx.fillStyle=p.c;ctx.fillRect(p.x,p.y,p.r,p.r*1.6);});
  requestAnimationFrame(loop);
}
loop();
// 5 baar fatake, alag alag jagah
[[.2,.35],[.8,.3],[.5,.2],[.3,.55],[.7,.5]].forEach((p,i)=>{
  setTimeout(()=>burst(innerWidth*p[0],innerHeight*p[1]),600+i*700);
});

// 3) Phir photo animation ke saath aati hai
setTimeout(()=>{
  document.getElementById('title').classList.add('show');
  document.getElementById('photo-box').classList.add('show');
  burst(innerWidth/2,innerHeight/2);
},4500);
setTimeout(()=>document.getElementById('go').classList.remove('hidden'),7000);
setTimeout(()=>clearInterval(balloonTimer),20000);