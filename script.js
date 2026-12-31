const screens=[...document.querySelectorAll('.screen')];const audio=document.getElementById('bgMusic');let page=0;
function show(n){screens[page].classList.remove('active');page=n;screens[page].classList.add('active');const m=screens[page].querySelector('.message');if(m)m.scrollTop=0}
function begin(){show(1);document.getElementById('music').hidden=false;audio.play().then(update).catch(()=>{document.getElementById('musicText').textContent='Tap ♫ for music'})}
function next(){show(Math.min(page+1,4))}function prev(){show(Math.max(page-1,0))}function finish(){show(4)}function restart(){show(0)}
function toggleMusic(){if(audio.paused){audio.play().then(update).catch(()=>document.getElementById('musicText').textContent='Music unavailable')}else{audio.pause();update()}}
function update(){document.getElementById('musicBtn').textContent=audio.paused?'♫':'Ⅱ';document.getElementById('musicText').textContent=audio.paused?'Music off':'Music on'}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'&&page>0&&page<4)next();if(e.key==='ArrowLeft'&&page>0&&page<4)prev()});