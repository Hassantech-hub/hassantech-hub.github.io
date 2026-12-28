const $=s=>document.querySelector(s)
$('#compact').onchange=e=>$('#previews').classList.toggle('compact',e.target.checked)
$('#reduce').checked=matchMedia('(prefers-reduced-motion: reduce)').matches
$('#reduce').onchange=e=>document.body.classList.toggle('reduce',e.target.checked)
$('#reduce').dispatchEvent(new Event('change'))
for(const key of ['A','B']){
 const a=key==='A',box=document.createElement('article')
 box.className=key
 box.setAttribute('aria-label','Version '+key)
 box.innerHTML=`<h3><b>${key}</b> ${a?'Poster':'Schedule'} <span>PREVIEW</span></h3>
 <div class="ticket"><div class="hero"><div class="art" aria-hidden="true">${Array.from({length:14},(_,i)=>'<i style="--i:'+i+'"></i>').join('')}</div><small>FRAME / LAGOS</small><h2>After Light</h2><strong>Sat 14 Mar · Studio 04</strong></div>
 <div class="pad"><div class="choices">${a?`<label>Showtime<select><option>16:00</option><option>18:00</option><option disabled>20:00 · Sold out</option></select></label>`:`<fieldset><legend>Showtime</legend><div class="times">${['16:00','18:00','20:00'].map((t,i)=>'<label><input type="radio" name="slot" value="'+t+'" '+(i===0?'checked':i===2?'disabled':'')+'><span>'+t+(i===2?' · Sold out':'')+'</span></label>').join('')}</div></fieldset>`}
 <div class="flex qty"><div><b>Tickets</b><div>₦4,500 each · Max 4</div></div>${a?'<select aria-label="Tickets"><option>1</option><option>2</option><option>3</option><option>4</option></select>':'<div class="step"><button aria-label="Remove ticket">−</button><output>1</output><button aria-label="Add ticket">+</button></div>'}</div></div>
 <div class="done" hidden tabindex="-1"><h2>Demo complete</h2><p>No tickets were issued.</p></div>
 <div class="flex sum" aria-live="polite"></div><button class="primary">Reserve tickets →</button></div></div>`
 $('#previews').append(box)
 const find=s=>box.querySelector(s),price=find('.sum'),action=find('.primary'),edit=find('.choices'),done=find('.done')
 let count=1
 function update(){
 const slot=find(a?'select':'input:checked').value
 if(!a){find('output').value=count;find('.step button').disabled=count===1;find('.step button:last-child').disabled=count===4}
 price.innerHTML='<span>'+slot+' · '+count+(count===1?' ticket':' tickets')+'</span><strong>₦'+(4500*count).toLocaleString('en-US')+'</strong>'
 }
 if(!a)box.querySelectorAll('.step button').forEach((btn,i)=>btn.onclick=()=>{count+=i?1:-1;update();if(btn.disabled)find(i?'.step button':'.step button:last-child').focus()})
 box.onchange=()=>{if(a)count=Number(find('.qty select').value);update()}
 action.onclick=()=>{edit.hidden=!edit.hidden;done.hidden=!edit.hidden;action.textContent=edit.hidden?'Change selection ↶':'Reserve tickets →';(edit.hidden?done:find(a?'select':'input:checked')).focus()}
 update()
}
const criteria=['Layout and hierarchy','Typography and legibility','Interaction and feedback','Phone layout and keyboard access','Motion and reduced motion','Overall visual polish']
$('#criteria').innerHTML=criteria.map((title,i)=>`<fieldset><legend>${title}</legend>${['A','B','Tie'].map(x=>'<label><input type="radio" required name="c'+i+'" value="'+x+'"> '+x+'</label>').join('')}</fieldset>`).join('')
$('#review').onchange=()=>$('#progress').textContent=document.querySelectorAll('#criteria :checked').length+' of 6 criteria'
$('#review').onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 const review=['# After Light | Interface comparison','Task — Reserve two tickets at 18:00. Change the time.','A — Poster / B — Schedule',...criteria.map((x,i)=>'- '+x+' — '+data.get('c'+i)),'Preferred version — '+$('#winner').value,'Release decision — '+$('#release').value,'## Evidence and trade-off',$('#why').value,'## First improvement and test',$('#fix').value].join('\n\n')
 const link=document.createElement('a')
 link.download='After-Light-review.md';link.href=URL.createObjectURL(new Blob([review],{type:'text/markdown'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 $('#status').textContent='Review prepared. Check your downloads.'
}
