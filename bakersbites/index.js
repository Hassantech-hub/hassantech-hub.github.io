function change(){
  var navbar =document.getElementById("navbar");
  var menuBtn = document.getElementById("menuBtn");
  let scrollValue = window.scrollY;
  if(scrollValue < 200){
      navbar.style.backgroundColor = "#320d0df7";
    }else{
    navbar.style.backgroundColor = "#320d0d ";
  }
}
window.addEventListener('scroll', change);


const nav=document.querySelector('#navBar,#showMenu'),toggle=document.querySelector('.menu-toggle'),modal=document.querySelector('dialog')
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close ×':'Menu ☰'}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
nav.onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}})
function pop(title,content){modal.innerHTML='<button class="close" aria-label="Close">×</button><h2 id="heading"></h2>'+content;modal.querySelector('h2').textContent=title;modal.querySelector('.close').onclick=()=>modal.close();modal.showModal()}
document.querySelectorAll('[data-book]').forEach(el=>el.onclick=e=>{
 e.preventDefault()
 pop('Table preview','<p>Try a sample reservation. No details are sent and no table will be booked.</p><label>Guests<select id="guests"><option>1</option><option selected>2</option><option>3</option><option>4</option><option>5</option><option>6</option></select></label><label>Time<select id="slot"><option>10:00</option><option>12:30</option><option>15:00</option><option>17:30</option></select></label><button id="try">Preview reservation</button><output aria-live="polite"></output>')
 modal.querySelector('#try').onclick=()=>modal.querySelector('output').textContent='Demo only — Table for '+modal.querySelector('#guests').value+' at '+modal.querySelector('#slot').value+'.'
 modal.onchange=()=>modal.querySelector('output').textContent=''
})
document.querySelectorAll('.filters button').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)))
 document.querySelectorAll('.ItemList').forEach(card=>card.hidden=btn.textContent!=='All'&&btn.textContent!==card.dataset.kind)
 const shown = document.querySelectorAll('.ItemList:not([hidden])').length
 document.querySelector('#menu-count').textContent = btn.textContent + ' · ' + shown + (shown === 1 ? ' item' : ' items')
})
document.querySelectorAll('.photos button').forEach(btn=>btn.onclick=()=>{pop('BakersBites gallery','<img alt="Café gallery detail">');modal.querySelector('img').src=btn.firstElementChild.src})
