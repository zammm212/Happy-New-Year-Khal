const screens=[...document.querySelectorAll('.screen')];const audio=document.getElementById('bgMusic');let page=0;
function show(n){screens[page].classList.remove('active');page=n;screens[page].classList.add('active');const m=screens[page].querySelector('.message');if(m)m.scrollTop=0}
function begin(){show(1);document.getElementById('music').hidden=false;audio.play().then(update).catch(()=>{document.getElementById('musicText').textContent='Tap ♫ for music'})}
function next(){show(Math.min(page+1,5))}function prev(){show(Math.max(page-1,0))}function finish(){show(4)}function restart(){show(0)}
function toggleMusic(){if(audio.paused){audio.play().then(update).catch(()=>document.getElementById('musicText').textContent='Music unavailable')}else{audio.pause();update()}}
function update(){document.getElementById('musicBtn').textContent=audio.paused?'♫':'Ⅱ';document.getElementById('musicText').textContent=audio.paused?'Music off':'Music on'}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&page>0&&page<4)next();if(e.key==='ArrowLeft'&&page>0&&page<4)prev()});

function answerYes(){
  const message=encodeURIComponent("Haii Kenzie, aku mau jadi HTS kamu ");
  window.location.href="https://wa.me/6281388077508?text="+message;
}
function runNo(){
  const btn=document.getElementById('noBtn');
  const area=document.getElementById('answerArea');
  const maxX=Math.max(0,area.clientWidth-btn.offsetWidth);
  const maxY=Math.max(0,area.clientHeight-btn.offsetHeight);
  btn.style.left=Math.round(Math.random()*maxX)+'px';
  btn.style.top=Math.round(Math.random()*maxY)+'px';
}
const noBtn=document.getElementById('noBtn');
noBtn.addEventListener('mouseenter',runNo);
noBtn.addEventListener('touchstart',e=>{e.preventDefault();runNo();},{passive:false});
