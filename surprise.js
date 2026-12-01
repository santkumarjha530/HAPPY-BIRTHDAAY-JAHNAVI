const blowBtn=document.getElementById('blow-btn');
const hint=document.getElementById('hint');
const cake1=document.getElementById('cake1');
const mocha=document.getElementById('mocha');
// 5 second tak candle jalti hai, phir button chalu
let sec=5;
const timer=setInterval(()=>{
  sec--;
  if(sec>0){hint.textContent='Candle jal rahi hai... '+sec;}
  else{clearInterval(timer);hint.textContent='Ab ek wish maango, phir button dabao 🕯️';blowBtn.disabled=false;}
},1000);
// Button dabao: candle bujhi -> Mocha cake leke aata hai
blowBtn.onclick=()=>{
  blowBtn.classList.add('hidden');hint.classList.add('hidden');
  cake1.classList.add('blown');
  setTimeout(()=>cake1.classList.add('gone'),1200);
  setTimeout(()=>mocha.classList.add('come'),1800);
  setTimeout(()=>{hearts(40);document.getElementById('cake-msg').classList.remove('hidden');},5000);
  setTimeout(()=>document.getElementById('next-btn').classList.remove('hidden'),6000);
};