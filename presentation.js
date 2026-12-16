'use strict';
(() => {
 const main=document.querySelector('main'); if(!main)return;
 const intro=document.createElement('section'); intro.id='overview';intro.className='presentation-intro';
 intro.innerHTML='<div><p class="eyebrow">Häagen-Dazs / Spec campaign</p><h1>Always in Season</h1><p class="lead">Seasons change.<br><span class="gold">Taste stays.</span></p><p>Häagen-Dazs year-round.</p><p class="small">Film / Entertainment partnership / Outdoor / Social / Retail</p></div><figure><div class="campaign-frame summer-study" role="img" aria-label="Summer shop-front composition study"></div><figcaption>Campaign composition / Art direction: Michael Shea Hussey. Images generated with AI. Brand, talent and locations uncommissioned.</figcaption></figure>';
 main.prepend(intro);
 const definitions=[['overview','The idea',intro],['spring','Spring',main.querySelector('#spring')],['summer','Summer',main.querySelector('#summer')],['autumn','Autumn',main.querySelector('#autumn')],['winter','Winter',main.querySelector('#winter')],['transitions','Transitions',main.querySelector('.relationship')],['edits','Film edits',main.querySelector('#edits')],['end-card','End card',main.querySelector('.campaign-closing')],['faces','Returning faces',main.querySelector('.rule-section')],['craft','Film craft',main.querySelector('.craft-grid')],['partnership','Film partnership',main.querySelector('#partnership')],['campaign-system','Channels',main.querySelector('#campaign-system')],['outdoor','Outdoor',main.querySelector('.outdoor')],['production','Production',main.querySelector('.production')]];
 const nav=document.createElement('nav');nav.className='presentation-nav';nav.setAttribute('aria-label','Campaign presentation');
 nav.innerHTML='<label for="chapter-choice">Explore</label><select id="chapter-choice">'+definitions.map(([id,label])=>`<option value="${id}">${label}</option>`).join('')+'</select><span class="presentation-count" aria-live="polite"></span><button type="button" data-step="-1">Previous</button><button type="button" data-step="1">Next</button>';
 const stage=document.createElement('div');stage.className='presentation-stage';
 definitions.forEach(([id,label,el])=>{el.id=id;el.classList.add('presentation-panel');if(id!=='overview'&&id!=='end-card')el.classList.add('slide');el.setAttribute('aria-label',label);stage.append(el);});
 [...main.children].forEach(el=>{if(el!==stage)el.hidden=true;});main.append(nav,stage);
 const contact=document.createElement('div');contact.className='presentation-contact';contact.innerHTML='<a href="notes.html">Research & disclosures</a><a href="mailto:mike.shea.huss@gmail.com">Let’s talk</a>';nav.append(contact);
 let active=0,revision=0,ready=false,transition=null;const choice=nav.querySelector('select');
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 function show(id,focus=false){
  const found=definitions.findIndex(p=>p[0]===id),next=found<0?0:found,previous=active,request=++revision;active=next;
  const commit=()=>{if(request!==revision)return;definitions.forEach(([, ,el],i)=>{el.hidden=i!==next;});choice.value=definitions[next][0];nav.querySelector('.presentation-count').textContent=`${next+1} / ${definitions.length}`;nav.querySelector('[data-step="-1"]').disabled=next===0;nav.querySelector('[data-step="1"]').disabled=next===definitions.length-1;stage.scrollTop=0;history.replaceState(null,'','#'+definitions[next][0]);if(focus){stage.tabIndex=-1;stage.focus({preventScroll:true});}};
  commit();
  ready=true;
 }
 ['spring-birthday-v10.jpg','summer-queue-v8.jpg','autumn-break-v8.jpg','winter-shop-v6.jpg','outdoor-spring-v5.jpg','outdoor-winter-v5.jpg','haagen-dazs-logo.png'].forEach(name=>{const preload=new Image();preload.src='assets/'+name;preload.decode?.().catch(()=>{});});
 choice.addEventListener('change',()=>show(choice.value,true));nav.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>show(definitions[active+Number(b.dataset.step)][0],true)));
 window.addEventListener('hashchange',()=>show(location.hash.slice(1)));
 document.addEventListener('keydown',event=>{if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target.closest('input,textarea,select,[contenteditable="true"]'))return;const delta=event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;if(!delta)return;event.preventDefault();const next=Math.max(0,Math.min(definitions.length-1,active+delta));if(next!==active)show(definitions[next][0],true);});
 document.body.classList.add('presentation');show(location.hash.slice(1));
 document.documentElement.classList.remove('arranging');
})();
(() => {
 const sequence=document.querySelector('#campaign-sequence');if(!sequence)return;
 const controls=document.createElement('div');controls.className='shot-controls';controls.setAttribute('aria-label','Shot navigation');controls.innerHTML='<button type="button" data-shot="-1">Previous shot</button><span aria-live="polite"></span><button type="button" data-shot="1">Next shot</button>';sequence.before(controls);
 let current=0;
 function update(reset=false){if(reset)current=0;const shots=[...sequence.children];shots.forEach((el,i)=>el.hidden=i!==current);controls.querySelector('span').textContent=`${current+1} / ${shots.length}`;controls.querySelector('[data-shot="-1"]').disabled=current===0;controls.querySelector('[data-shot="1"]').disabled=current===shots.length-1;}
 controls.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{current+=Number(b.dataset.shot);update();}));new MutationObserver(()=>update(true)).observe(sequence,{childList:true});update();
})();
