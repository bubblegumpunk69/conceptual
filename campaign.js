'use strict';
const positions=['0% 0%','100% 0%','0% 100%','100% 100%'];
const names=['Spring','Summer','Autumn','Winter'];
const cuts={
'60':[
 ['00–06',0,'The gathering','A birthday table, one cake. Someone cuts it; nobody stops talking.','Off-key Happy Birthday. A knife through ice cream.'],
 ['06–13',0,'The portion','A plate passes a child. Theirs arrives. Both hands pull it in. Remember the face; winter needs it.','Plates, forks, birthday noise. The plate travels left to right.'],
 ['13–20',1,'Summer, outside','The friends walk up as a parent and child step inside. By the window, two customers linger over a sundae and a shake.','The door opens. A spoon on glass. The street softens.'],
 ['20–27',1,'Through the door','The friends slow, then follow them in. Hold the step from street to shop.','A helmet changes hands, small talk, the door swinging shut.'],
 ['27–34',2,'The table','Cut from the doorway to a table on set: cast and crew, bars in hand. A script and a radio say work.','Talk already underway.'],
 ['34–42',2,'Making room','Two fingers up. A Häagen-Dazs rep with the carrier catches it: two bars. Talk carries on.','A napkin, a bench shifting, the start of a laugh.'],
 ['42–48',3,'The return','The same friends, now in winter layers, reach the seemingly empty shop. A bike gets locked. One heads for the door.','Break chatter gives way to the winter street.'],
 ['48–56',3,'Already here','Bell. The employee looks up. A parent and the familiar child pick a small cup; two teenage girls talk by the window. The friends come in.','One bell, a quiet welcome, the cabinet. Nobody says “hey, it’s you.”'],
 ['56–60',4,'Always in Season.','Häagen-Dazs and the line. Four clear seconds.','Shop sound under the end frame. Music stays open.']
],
'30':[
 ['00–06',0,'Birthday','Cut the cake, pass a portion, land on the familiar child receiving it. Product and brand live inside the scene.','Birthday voices, a plate landing.'],
 ['06–13',1,'The stop','The friends walk up as a parent and child step inside; the sundae and shake stay by the window. One clear movement, street to door.','Door and street.'],
 ['13–20',2,'Craft break','The doorway becomes a table on set. Two fingers ask for two bars. The rep catches it. Keep it small.','Table talk, a bench shifting.'],
 ['20–27',3,'The winter shop','A short approach to the seemingly empty shop. Bell. The employee looks up. Parent, child and two teenage girls; the friends come in.','Winter hush and a single bell.'],
 ['27–30',4,'Always in Season.','Three seconds. Keep the quiet scene’s sound underneath.','A cup set down.']
]};
const shorts=[
 ['Spring / Cake',0,'00–04: Birthday gathering; begin the cut.','04–08: Pass a portion beyond the child.','08–12: Their own arrives; first attention belongs to the cake.','12–15: Always in Season. Häagen-Dazs logo below, with clear breathing room.','One complete act of sharing. The child’s later return is a bonus, not required context.'],
 ['Summer / The stop',1,'00–04: Two customers linger by the window over a sundae and a shake.','04–08: A parent and child step inside.','08–12: The friends slow, then follow them in.','12–15: Always in Season. Häagen-Dazs logo below, with clear breathing room.','The stop reads on its own. No knowledge of the friends’ winter return is needed.'],
 ['Autumn / Craft break',2,'00–04: Cast and crew sit over bars.','04–08: Two fingers go up: two more.','08–12: A Häagen-Dazs rep with the carrier catches the request.','12–15: Always in Season. Häagen-Dazs logo below, with clear breathing room.','The partnership can expand to 30 seconds around a specific cast interaction. No film or talent is attached.'],
 ['Winter / Already here',3,'00–04: The friends approach the apparently empty shop.','04–07: Door opens; the bell chimes.','07–12: Employee looks up; parent and child choose a cup. Two teenage girls talk by the window.','12–15: Always in Season. Häagen-Dazs logo below, with clear breathing room.','A quiet discovery that works without recognizing the returning child.']
];
const notes={60:'The long cut, for selected paid placements and brand channels. Timings are a working plan; the studies show places, not every setup.',30:'The introduction, and the hard one: four clear actions and the winter reveal. No product montage.',15:'Four stand-alone spots, each with its own start and finish. Combined films drop the repeated end frames and spend that time on transitions.'};
function renderCut(key){const region=document.querySelector('#campaign-sequence');if(!region)return;region.classList.toggle('shorts',key==='15');if(key==='15'){region.innerHTML=shorts.map(s=>`<article class="season-short"><div class="campaign-frame ${s[1]===1?'summer-study':''}" style="--pos:${positions[s[1]]}" role="img" aria-label="Generated ${names[s[1]].toLowerCase()} composition study"></div><h3>${s[0]}</h3><ol>${s.slice(2,6).map(b=>`<li>${b}</li>`).join('')}</ol><p class="small">${s[6]}</p><div class="note"><span class="note-label">Proposed edit</span><p>${notes[key]}</p></div></article>`).join('');}else{region.innerHTML=cuts[key].map(s=>`<article class="shot"><span class="time">${s[0]} seconds</span><div class="campaign-frame ${s[1]===4?'campaign-end':s[1]===1?'summer-study':''}" ${s[1]===4?'':`style="--pos:${positions[s[1]]}"`} role="img" aria-label="${s[1]===4?'Proposed brand end frame':`Generated ${names[s[1]].toLowerCase()} environment study`}">${s[1]===4?'<span class="end-line">Always in Season.</span><img class="end-logo" src="assets/haagen-dazs-logo.png" alt="Häagen-Dazs">':''}</div><h3>${s[2]}</h3><p>${s[3]}</p><p class="small">${s[4]}</p><div class="note"><span class="note-label">Proposed edit</span><p>${notes[key]}</p></div></article>`).join('');}}
renderCut('60');
document.querySelectorAll('[data-cut]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-cut]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderCut(button.dataset.cut);}));
