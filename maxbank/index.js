
// FUNCTION FOR MENU BAR SLIDING IN FROM THE RIGHT//

function menuBar(){menu(true)}
function exitMenuBar(){menu(false)}
const nav=document.querySelector('#navBar,#showMenu'),toggle=document.querySelector('.menu-toggle'),modal=document.querySelector('dialog')
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close ×':'Menu ☰'}
toggle.onclick=()=>menu(!nav.classList.contains('open'))
nav.onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}})
function pop(title,content){modal.innerHTML='<button class="close" aria-label="Close">×</button><h2 id="heading"></h2>'+content;modal.querySelector('h2').textContent=title;modal.querySelector('.close').onclick=()=>modal.close();modal.showModal()}
document.querySelectorAll('.register button').forEach(btn=>btn.onclick=()=>{pop(btn.textContent==='SIGN UP'?'Account preview':'Returning customer preview','<p>MaxBank is a design demo. No accounts, passwords or banking details are needed.</p><button id="explore">Explore services</button>');document.querySelector('#explore').onclick=()=>{modal.close();location.hash='SERVICE'}})
document.querySelectorAll('.ServiceList button').forEach((btn,i)=>btn.onclick=()=>pop(btn.parentElement.querySelector('h2').textContent,'<p>'+['A comparison would show the interest rate, minimum balance and how often interest is paid.','This section would explain eligibility, limits and exclusions for each account.','This section would list the costs of transfers, card replacements and account maintenance.'][i]+'</p><small>Illustrative design only. No financial products are offered.</small>'))
