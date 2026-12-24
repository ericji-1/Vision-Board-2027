
const base=new Image;base.src='data:image/jpeg;base64,'+`
{{corkboard.jpg}}
`.trim()
const $=id=>document.getElementById(id),ctx=c.getContext('2d'),W=1672,H=941,esc=s=>String(s??'').replace(/[&<>"']/g,a=>'&#'+a.charCodeAt()+';')
const topics=['Build','Become','Strength','Explore','Connect','Independence'],areas=[[75,40,490,370],[595,40,500,350],[1110,45,505,355],[55,450,490,410],[555,505,580,365],[1170,450,450,385]]
const photos=[[109,109,260,154],[135,285,121,94],[305,299,124,84],[626,106,236,187],[657,318,147,53],[912,88,139,124],[878,235,126,102],[1157,110,282,194],[1484,117,110,112],[1455,265,126,105],[96,525,264,189],[411,518,110,115],[376,666,111,72],[586,571,261,157],[875,560,212,165],[610,749,211,88],[1139,701,116,80],[1269,713,114,82]]
const pins=[[462,310,66,88],[548,408,76,76],[1016,271,71,71],[1353,327,79,79],[974,394,83,80],[1064,435,106,49],[840,746,49,106],[1189,786,58,87]]
const collection=pins.concat([[0,0,80,80],[0,0,92,90],[0,0,109,91],[0,0,120,56],[0,0,45,90],[0,0,110,77],[0,0,84,91],[0,0,108,57],[0,0,80,80]])
const titles=['Launch our app','Ship the first build','Partner with pro athletes','Statistics at Purdue','Study consistently','Explore premed','Learn about medicine','Bench 315 lb','Build healthier habits','Train consistently','Back to the mountains','Hike the Norwegian fjords','See a new concert','Make time for family','Make friends and go on dates','Dinner in Shanghai','Spend less','Earn more']
const steps=['Ask athletes what they want to improve|Test form feedback across sports|Collect feedback','Build the first prototype|Test with athletes|Launch the app','Show a coach|Arrange a pro trial|Agree on a partnership','Choose a tennis question|Analyze the data|Share my findings','Block study time|Keep it for a month','Meet a premed advisor|Map out prerequisites','Talk to a physician|Reflect on the experience','Log my baseline|Reach 275|Reach 315','Plan meals|Cook consistently','Schedule sessions|Review my training log','Choose a friend to travel with|Set dates|Take the photo','Choose a route|Book the trip|Reach the viewpoint','Find a show|Go with friends','Call home|Plan a weekend together','Invite a teammate to hit|Organize a weekend trip|Ask someone on a date','Call family in Shanghai|Book the trip|Share a meal','Review expenses|Set a budget','Choose an income project|Earn my first dollar']
const memories={"3": "data:image/webp;base64,{{bell-tower.webp}}", "7": "data:image/webp;base64,{{bench.webp}}", "10": "data:image/webp;base64,{{mountains.webp}}", "13": "data:image/webp;base64,{{family.webp}}", "15": "data:image/webp;base64,{{shanghai.webp}}"}
const reflections=["My friends and I are building a sports biomechanics app. In 2027, I want to watch an athlete use it to spot a problem with their form and correct it on the next rep.","I want to put our first build in the hands of athletes from different sports and see what actually helps them.","I’d love to watch a pro try our app and hear what they spotted that we missed.","I came to Purdue to study statistics. This year, I want to use what I’ve learned to answer a question from the tennis court.","I want to sit down and study on an ordinary Tuesday, even when the exam is weeks away.","My family’s experiences with health problems made me curious about medicine. I want to find out if it’s right for me.","I want to hear what an ordinary day in medicine looks like, including the parts I wouldn’t see in class.","I want a photo of the moment I finally bench 315 pounds, with three plates on each side.","I want to learn to cook a few meals I’ll look forward to eating, even during a busy week.","I want the energy to say yes when someone asks if I’m up for a hike.","I already have this photo with a friend in the mountains. In 2027, I want to take another one in Norway.","I want to hike a trail in Norway and see the fjords from the top.","I want a song that takes me right back to the crowd.","Even when school gets busy, I want to know what’s happening at home.","I want to be the one who gets the plan out of the group chat. When I like someone, I want to ask them out.","When I picture going back to Shanghai, I see the skyline first. Then I think about everyone I want to sit down with for dinner.","I’d like to spend less on things I forget about and save more for trips I’ll remember.","I want to earn enough from something I build to help pay for my next trip."]
const group=i=>[0,0,0,1,1,1,1,2,2,2,3,3,3,4,4,4,5,5][i]
let original={name:'Eric Ji',items:photos.map((r,i)=>({title:titles[i],tasks:steps[i].split('|'),done:[],color:i===0||i===12||!!memories[i],pic:memories[i],note:reflections[i]})),pins:[]},b=original,db,all=[],z=1,x=0,y=0,drag,timer,imgs={},snap=[],sound=false
const own=()=>b!==original&&b!==linked, req=indexedDB.open('still2027',1)
req.onupgradeneeded=()=>req.result.createObjectStore('boards',{keyPath:'id'})
let localReady;const loaded=new Promise(resolve=>localReady=resolve);req.onerror=()=>localReady();req.onsuccess=()=>{db=req.result;let r=db.transaction('boards').objectStore('boards').getAll();r.onerror=()=>localReady();r.onsuccess=()=>{all=r.result.map(refreshDefaults);localReady()}}
function save(synced=false){if(!own())return;if(synced!==true)b.synced=false;if(!db)return say('Storage unavailable. Export before leaving.');let t=db.transaction('boards','readwrite');t.objectStore('boards').put(b);t.onabort=()=>say('Storage full. Export before leaving.')}
function say(s){clearTimeout(timer);tip.innerHTML='<span>'+esc(s)+'</span>';timer=setTimeout(()=>tip.innerHTML='',3600)}
const detailsSheet=new Image();detailsSheet.src='data:image/webp;base64,{{details.webp}}'
const concert=new Image();concert.src='data:image/webp;base64,{{concert.webp}}'
const sports=new Image();sports.src='data:image/webp;base64,{{sports.webp}}'
const scenes=new Image()
scenes.src='data:image/webp;base64,{{scenes.webp}}'
const cells={0:0,2:1,14:2,17:3,1:4,3:5,7:6,10:7,13:8}
function template(i){
 const tile=[4,5,6,8,9,11,16].indexOf(i)
 if(tile>=0){
  const w=detailsSheet.width/2,h=detailsSheet.height/4
  return [detailsSheet,tile%2*w+12,Math.floor(tile/2)*h+12,w-24,h-24]
 }
 if(i===12)return [concert,0,750,864,560]
 if(i<3)return [sports,[0,2,1][i]*724+12,12,700,700]
 if(!(i in cells))return [base,...photos[i]]
 const n=cells[i],w=scenes.width/3,h=scenes.height/3
 return [scenes,n%3*w+12,Math.floor(n/3)*h+12,w-24,h-24]
}
const crops=[]
function src(i){
 if(crops[i])return crops[i]
 const [im,x,y,w,h]=template(i),canvas=document.createElement('canvas')
 canvas.width=Math.floor(w);canvas.height=Math.floor(h)
 canvas.getContext('2d').drawImage(im,x,y,w,h,0,0,canvas.width,canvas.height)
 return crops[i]=canvas.toDataURL()
}
function image(url){if(!imgs[url]){let im=imgs[url]=new Image;im.onload=()=>paint();im.src=url}return imgs[url]}
// The fixed cork surface is built once in board coordinates.
let backing
function drawBacking(){
 if(backing){ctx.drawImage(backing,0,0);return}
 backing=document.createElement('canvas');backing.width=W;backing.height=H
 const g=backing.getContext('2d')
 g.drawImage(base,0,0)
 g.save()
 g.beginPath();g.moveTo(39,36);g.lineTo(1631,34);g.lineTo(1632,886);g.lineTo(39,886);g.closePath();g.clip()
 let seed=2719
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const sample=[[245,409],[455,396],[241,408],[1345,390],[1500,398],[938,458],[991,462],[1455,397],[1388,393],[454,401]]
 const tile=document.createElement('canvas');tile.width=tile.height=76
 const tc=tile.getContext('2d'),mask=tc.createRadialGradient(38,38,28,38,38,38)
 mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000')
 const stamps=sample.map(([x,y])=>{
  const stamp=document.createElement('canvas');stamp.width=stamp.height=76
  let p=stamp.getContext('2d')
  p.drawImage(base,x,y,76,76,0,0,76,76)
  p.globalCompositeOperation='destination-in';p.fillStyle=mask;p.fillRect(0,0,76,76)
  return stamp
 })
 g.fillStyle='#af7042';g.fillRect(0,0,W,H)
 for(let y=28;y<920;y+=36)for(let x=26;x<1670;x+=36){
  g.save();g.translate(x+Math.floor(rand()*7),y+Math.floor(rand()*7));g.rotate(Math.floor(rand()*4)*Math.PI/2)
  g.drawImage(stamps[Math.floor(rand()*stamps.length)],-38,-38);g.restore()
 }
 let light=g.createLinearGradient(0,0,W,H)
 light.addColorStop(0,'#fff3cf28');light.addColorStop(.44,'#ffc88706');light.addColorStop(1,'#2b12052a')
 g.fillStyle=light;g.fillRect(0,0,W,H)
 for(const [x,y,u,v,length] of [[40,0,72,0,1],[1632,0,1612,0,1],[0,35,0,64,1],[0,886,0,869,1]]){
  let shade=g.createLinearGradient(x,y,u,v);shade.addColorStop(0,'#210e04a0');shade.addColorStop(length,'#210e0400');g.fillStyle=shade;g.fillRect(0,0,W,H)
 }
 g.restore()
 // Repair the bottom frame under the old image's baked-in toolbar.
 g.drawImage(base,268,885,188,20,46,885,188,20)
 function detail(path){
  const shape=new Path2D(path)
  g.save();g.shadowColor='#30160062';g.shadowBlur=6;g.shadowOffsetY=4;g.fillStyle='#b69169';g.fill(shape);g.restore()
  g.save();g.clip(shape);g.drawImage(base,0,0)
  if(path.startsWith('M393 94')){
   g.fillStyle='#f5e7d0';g.fillRect(390,96,161,218)
   g.strokeStyle='#494239';g.lineWidth=2.3;g.lineCap='round'
   g.stroke(new Path2D('M470 184L452 227L489 231L495 274L508 275M452 227L439 258L408 238L402 246M470 184L493 209L516 183M470 184L436 192L422 219M469 185L476 176'))
   g.stroke(new Path2D('M486 167A10 10 0 1 1 466 167A10 10 0 1 1 486 167'))
   for(const [x,y] of [[470,184],[452,227],[489,231],[495,274],[439,258],[493,209],[436,192]]){
    g.beginPath();g.arc(x,y,3,0,7);g.fill();g.stroke()
   }
   g.strokeStyle='#a04a33';g.lineWidth=1;g.stroke(new Path2D('M469 228Q470 220 460 212M477 230Q477 243 490 244M405 282H530'))
  }
  g.restore()
 }
 for(const path of [
 'M113 57L211 56L211 87L114 89Z','M647 55H762V85H647Z','M1165 55H1285V86H1165Z',
 'M101 463L213 461L214 493L101 495Z','M601 510L711 507L712 538L602 541Z','M1185 469L1339 468V500H1185Z',
 'M393 94L454 94Q460 74 468 94L550 96L542 300Q540 310 526 309L394 307Z',
 'M1169 310L1246 310Q1254 298 1261 310H1332L1334 386H1166Z',
 'M721 375L815 368Q822 356 830 367L919 360L928 521Q844 552 732 544Z',
 'M101 752L154 747Q161 735 168 746L246 743L253 825L105 835Z',
 'M274 761L294 752L421 748L432 761L437 834L286 842L276 833Z',
 'M1413 502L1482 502Q1490 489 1498 501L1584 501L1574 674L1419 666Z',
 'M1141 513L1322 510Q1330 497 1337 510L1406 511L1417 688L1146 684Z',
 ])detail(path)
 ctx.drawImage(backing,0,0)
}
const sheet=new Image(),logo=new Image(),second=new Image()
sheet.src='data:image/webp;base64,{{pins.webp}}'
logo.src='data:image/png;base64,{{usta.png}}'
second.src='data:image/webp;base64,{{more.webp}}'
function medal(g,usta){
 g.translate(200,200)
 const metal=g.createLinearGradient(-165,-98,158,132)
 ;['#736858','#fffef1','#958879','#fff','#55504d','#e8dfca','#7d7873','#fff9ed'].forEach((v,i)=>metal.addColorStop(i/7,v))
 function disk(r,c){g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=c;g.fill()}
 function label(s,y,size,color,weight=700){
  g.fillStyle=color;g.font=weight+' '+size+'px Arial';g.textAlign='center';g.fillText(s,0,y)
 }
 function arc(s,r,span,sz,bottom=false){
  for(let i=0;i<s.length;i++){
   g.save();g.rotate((bottom?-1:1)*span*(i/(s.length-1)-.5));label(s[i],bottom?r:-r,sz,usta?'#eee8de':metal);g.restore()
  }
 }
 disk(199,'#312820');disk(197,metal);disk(192,usta?'#080d18':'#061c57')
 if(usta){
  disk(148,metal);disk(144,'#f3e7d3')
  arc('SPORTSMANSHIP',155,2.58,35);arc('AWARD',184,.88,38,true)
  g.save();g.globalCompositeOperation='multiply';g.drawImage(logo,-178,-73,321,124.4);g.restore();label('find yourself in the game',-4,15,'#0f2028')
  g.save();g.transform(1.32,0,-.09,1,9,0);label('MIDWEST',96,25,'#101624');g.restore()
 }else{
  disk(147,metal);disk(135,'#071b48')
  for(let n=0;n<8;n++){
   g.rotate(Math.PI/4);g.fillStyle=metal;g.fill(new Path2D('M-24 -94L0 -183L24 -94Z'));g.fillStyle='#111c39a6';g.fill(new Path2D('M0 -95V-180L21 -94Z'))
  }
  disk(111,metal);disk(107,'#59b2e0');disk(100,'#081c50')
  arc('STUDENT',73,1.64,19);arc('AMBASSADORS',91,2.18,17,true)
  g.textAlign='center';g.fillStyle='#fffbe8';g.font='900 69px Georgia,serif';g.strokeStyle=metal;g.lineWidth=3;g.strokeText('HHS',0,24,163);g.fillText('HHS',0,24,163)
 }
 const shine=g.createLinearGradient(-50,-195,50,195)
 ;['#ffffff45','#fff0','#0001','#fff2','#fff0','#0003'].forEach((v,i)=>shine.addColorStop(i/5,v));disk(195,shine)
}
function journey(g){
 const rim=g.createLinearGradient(0,0,400,400)
 ;['#45382c','#fffde8','#8e8277','#fff','#3e3529'].forEach((c,i)=>rim.addColorStop(i/4,c))
 function box(r,c){g.beginPath();g.roundRect(r,r,400-2*r,400-2*r,26);g.fillStyle=c;g.fill()}
 box(1,rim);box(9,'#122431');box(15,'#fffcf0')
 g.beginPath();g.roundRect(29,29,342,267,15);g.fillStyle='#a0d0ea';g.fill();g.save();g.clip()
 g.fillStyle='#579756';g.fillRect(20,195,360,109)
 g.fillStyle='#979e93';g.fill(new Path2D('M185 197H214L302 300H101Z'))
 g.fillStyle='#61462d';g.fillRect(303,138,12,118)
 for(let j=0;j<44;j++){g.beginPath();g.fillStyle=j<24?'#245031':'#ef9960';g.arc(310+Math.sin(j*7)*48,156+Math.cos(j*5)*46,j<24?29:9,0,7);g.fill()}
 g.fillStyle='#205483';g.fillRect(112,155,148,64);g.restore()
 g.textAlign='center';g.fillStyle='#fff';g.font='bold 24px serif';g.fillText('2025',186,181);g.fillText('DECA',186,206)
 g.fillStyle='#132836';g.font='21px monospace';g.fillText('TX → ATL',114,324);g.font='bold 30px monospace';g.fillText('JOURNEY TO ICDC',200,364)
}
function renderPin(g,i){
 const {width:w,height:h}=g.canvas
 g.save();g.setTransform(w/400,0,0,h/400,0,0)
 if(i===16)journey(g);else if(i===2||i===3)medal(g,i===3)
 else{
  const [x,y,a,l]=cuts[i],k=Math.min(w/a,h/l)
  g.setTransform(k,0,0,k,(w-a*k)/2,(h-l*k)/2)
  g.imageSmoothingQuality='high';g.drawImage(i>=8||i===4?second:sheet,x,y,a,l,0,0,a,l)
  if(i===14){g.fillStyle="#071b49";g.fillRect(133,321,114,34);g.fillStyle="#fff8ec";g.font="bold 27px Georgia";g.textAlign="center";g.fillText("2 0 2 6",190,348)}
 }
 g.restore()
}
const cuts=[[473,408,310,401],[438,24,383,379],null,null,[12,438,379,375],[3,529,417,191],[950,405,190,402],[460,812,283,426],[23,35,391,397],[434,30,385,404],[820,48,433,369],[410,504,481,279],[949,436,228,401],[18,820,354,400],[372,827,345,385],[721,884,531,304]]

function progress(t){return t.done.filter(Boolean).length/t.tasks.length}
const pieces=[],angles=[-3.6,-4,1,-1.4,-1,1,-4,-1,2,0,-4,3,5,-2,0,-1,-1,0]
const frames=[[92,96,291,214],[119,270,153,124],[291,285,149,115],[608,95,282,216],[622,299,188,85],[896,73,164,153],[868,222,146,133],[1146,99,305,223],[1475,105,131,140],[1443,250,148,131],[81,504,317,231],[398,503,137,144],[365,649,136,105],[576,556,290,197],[865,545,231,194],[600,734,231,112],[1129,690,141,103],[1259,701,132,104]]
function layer(r,kind,i){
 const [a,h,w,l]=r,el=document.createElement('div'),surface=document.createElement('canvas')
 el.className='piece '+kind;el.tabIndex=0;el.setAttribute('role','button')
 el.style.cssText='left:'+a+'px;top:'+h+'px;width:'+w+'px;height:'+l+'px;--tilt:'+(angles[i]||0)+'deg;--ink:'+([0,3,7,10,13].includes(i)?'#bc2915':'#edd3a7')
 el.dataset.slot=pieces.length;el.append(surface);wall.append(el);surface.width=w*(kind==='pin'?4:3);surface.height=l*(kind==='pin'?4:3)
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();kind==='photo'?card(i):pin(i)}}
 pieces.push({el,surface,r,angle:kind==='photo'?angles[i]:0})
 if(kind==='pin')el.style.setProperty('--tilt','0deg')
}
frames.forEach((r,i)=>layer(r,'photo',i));pins.forEach((r,i)=>layer(r,'pin',i))
function snapshot(raw=false){
 const result=document.createElement('canvas');result.width=W;result.height=H;const g=result.getContext('2d')
 g.drawImage(c,0,0)
 itemsOnWall().forEach(({surface},i)=>{
 const [a,h,w,l,angle]=placement(i);if(b.hide?.[i])return;g.save();g.translate(a+w/2,h+l/2);g.rotate(angle*Math.PI/180)
 g.shadowColor='#30170859';g.shadowBlur=i<18?5:2;g.shadowOffsetY=i<18?4:2;g.shadowOffsetX=1
 g.drawImage(surface,-w/2,-l/2,w,l)
 if(i<18){g.fillStyle=[0,3,7,10,13].includes(i)?'#ac2010':'#eacaa0';g.beginPath();g.arc(0,-l/2+2,6,0,Math.PI*2);g.fill()}
 g.restore()})
 return raw?result:result.toDataURL()
}
function light(){
 const now=new Date(),hr=now.getHours()+now.getMinutes()/60
 wall.style.setProperty('--sun',hr<6||hr>=20?'linear-gradient(115deg,#ffb74310,transparent 40%,#20132632)':hr>=16?'linear-gradient(126deg,#ffd38024 2%,transparent 57%,#62331720)':'linear-gradient(125deg,#fffcec11,transparent 58%,#4322020d)')
}
setInterval(light,60000)
const pinNames=['Pozza di Fassa','Grindelwald First','HHS Student Ambassadors','USTA Midwest Sportsmanship Award','Dolomiti','Puerto Rico','I ♥ SH','Ohio DECA 2025','Yonex USA','Indiana ICDC 2025','Pennsylvania DECA','Colorado DECA','Ohio DECA','75 years','DECA rocket','Jersey Mike’s','Journey to ICDC']
const written={
 4:['Study every week'],5:['Explore','premed'],6:['Talk to a','physician'],8:['Cook more','at home'],9:['Stick to my','gym split'],11:['Hike the','fjords'],12:['See a new','concert'],14:['Make new friends','Go on a date'],16:['Spend less','Save for trips'],17:['Earn more','from my projects']
}
function goalPaper(g,w,h,i,t){
 const lines=[t.title]
 const wash=g.createLinearGradient(0,0,w,h);wash.addColorStop(0,'#fffbee');wash.addColorStop(1,[5,9,12,17].includes(i)?'#eddbb9':'#efe7d4')
 g.fillStyle=wash;g.fillRect(0,0,w,h)
 let size=Math.min(34,Math.round(w*.18),Math.floor((h-20)/(lines.length*1.12)))
 const font=()=>g.font='500 '+size+'px Caveat, Georgia'
 font()
 while(size>14&&lines.some(l=>g.measureText(l).width>w-20)){size--;font()}
 const advance=size*1.18
 g.textBaseline='middle';g.textAlign='center'
 lines.forEach((line,n)=>{
  const y=h/2+4+(n-(lines.length-1)/2)*advance
  g.fillStyle='#7790a845';g.fillRect(9,y+size*.53,w-18,1)
  g.fillStyle='#342b23';g.fillText(line,w/2,y,w-16)
 })
 g.textAlign='left';g.textBaseline='alphabetic'
}
let arranging=false,chosen=-1,historyBack=[],historyForward=[],carry=null,extraPieces=[]
const itemsOnWall=()=>pieces.concat(extraPieces)
const defaults=pieces.map(p=>[...p.r,p.angle])
function placement(i){
 const q=b.layout?.[i]||defaults[i]||[790,420,82,82,0]
 return [...q]
}
function limit(q){
 let [u,v,w,h,a]=q
 return [Math.max(43,Math.min(W-44-w,u)),Math.max(42,Math.min(877-h,v)),w,h,a]
}
function updatePlacement(i){
 const p=itemsOnWall()[i],q=placement(i);if(!p)return
 const [u,v,w,h,a]=q
 p.el.style.left=u+'px';p.el.style.top=v+'px';p.el.style.width=w+'px';p.el.style.height=h+'px';p.el.style.setProperty('--tilt',a+'deg')
 p.surface.style.width='100%';p.surface.style.height='100%'
 p.el.classList.toggle('chosen',i===chosen&&arranging)
 p.el.classList.toggle('off',!!b.hide?.[i])
}
function renderExtras(){
 extraPieces.forEach(p=>p.el.remove());extraPieces=[]
 for(const [j,index] of (b.decor||[]).entries()){
  const i=j+26,originalPin=collection[index]
  const el=document.createElement('div'),surface=document.createElement('canvas')
  surface.width=originalPin[2]*4;surface.height=originalPin[3]*4
  const g=surface.getContext('2d');renderPin(g,index,)
  el.tabIndex=0;el.setAttribute('role','button');el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();own()&&arranging?pinPalette(i):pin(index,i)}};el.className='piece extra';el.dataset.slot=i;el.append(surface);el.setAttribute('aria-label',pinNames[index]+' pin')
  wall.append(el);extraPieces.push({el,surface})
 }
 itemsOnWall().forEach((p,i)=>updatePlacement(i))
 $('arrange').hidden=!own()
}
function layoutState(){return JSON.stringify([b.layout||{},b.hide||{},b.decor||[],b.pinNotes||{}])}
function remember(){historyBack.push(layoutState());if(historyBack.length>60)historyBack.shift();historyForward=[]}
function restoreLayout(from,to){
 if(!from.length)return
 to.push(layoutState());const [layout,hide,decor,notes]=JSON.parse(from.pop());for(const k in b.pinNotes)if(+k<26||(+k-26<decor.length&&decor[k-26]===b.decor?.[k-26]))notes[k]=b.pinNotes[k];Object.assign(b,{layout,hide,decor,pinNotes:notes});chosen=-1;save();paint();toolbar()
}
function toolbar(){
 const tools=$('tools');tools.hidden=!arranging
 wall.classList.toggle('arranging',arranging)
 $('arrange').textContent=arranging?'Done':'Arrange'
 if(!arranging)return
 tools.innerHTML='<button id=undo>Undo</button><button id=redo>Redo</button><button id=addPin>+ Pin</button>'+(chosen>=0?'<button id=leftTurn aria-label="Rotate left">↶</button><button id=rightTurn aria-label="Rotate right">↷</button><button id=smaller>Smaller</button><button id=bigger>Larger</button><button id=openChosen>Edit</button><button id=hidePiece>Hide</button>':'')+'<button id=resetLayout>Reset layout</button>'
 $('undo').disabled=!historyBack.length;$('redo').disabled=!historyForward.length
 $('undo').onclick=()=>restoreLayout(historyBack,historyForward);$('redo').onclick=()=>restoreLayout(historyForward,historyBack)
 $('addPin').onclick=()=>pinPalette()
 $('resetLayout').onclick=()=>{remember();b.layout={};b.hide={};b.decor=[];for(const key in b.pinNotes)if(+key>=26)delete b.pinNotes[key];chosen=-1;save();paint();toolbar()}
 if(chosen<0)return
 $('leftTurn').onclick=()=>adjust(-4,1);$('rightTurn').onclick=()=>adjust(4,1)
 $('smaller').onclick=()=>adjust(0,.9);$('bigger').onclick=()=>adjust(0,1.11)
 $('openChosen').onclick=()=>chosen<18?card(chosen):chosen<26?pin(chosen-18):pinPalette(chosen)
 $('hidePiece').onclick=()=>{remember();(b.hide??={})[chosen]=true;updatePlacement(chosen);chosen=-1;toolbar();save()}
}
function toggleArrange(value){
 arranging=own()&&value;chosen=-1;carry=null;liftPhoto(null);toolbar();itemsOnWall().forEach((p,i)=>updatePlacement(i))
 if(arranging)say('Drag a photo or pin. Tap it to resize or rotate.')
}
$('arrange').onclick=()=>toggleArrange(!arranging)
function adjust(a,k){
 const [u,v,w,h,r]=placement(chosen)
 if(w*k<36||w*k>580||h*k>550)return
 remember();(b.layout??={})[chosen]=limit([u+(1-k)*w/2,v+(1-k)*h/2,w*k,h*k,r+a]);updatePlacement(chosen);toolbar();save()
}
function pinPalette(replace){
 show('Pin collection','<p>Choose an enamel pin to place on the board.</p><div class=palette>'+collection.map((r,i)=>{
 const t=document.createElement('canvas');t.width=r[2];t.height=r[3];renderPin(t.getContext('2d'),i,r[0],r[1]);return '<button data-pin="'+i+'"><img alt="'+pinNames[i]+'" src="'+t.toDataURL()+'"></button>'
 }).join('')+'</div>')
 content.querySelectorAll('[data-pin]').forEach(button=>button.onclick=()=>{
  const i=Number(button.dataset.pin);remember();b.decor??=[]
  if(replace!==undefined){b.decor[replace-26]=i;chosen=replace}
  else{
   if(b.decor.length>=40)return alert('Your board already has 40 extra pins.')
   chosen=26+b.decor.length;b.decor.push(i)
   const w=collection[i][2],h=collection[i][3]
   ;(b.layout??={})[chosen]=limit([(stage.clientWidth/2-x)/z-w/2,(stage.clientHeight/2-y)/z-h/2,w,h,0])
  }
  d.close();paint();save();toolbar()
 })
}
function startMove(e,slot){
 if(!arranging||slot===undefined)return false
 chosen=Number(slot);carry={x:e.clientX,y:e.clientY,q:placement(chosen),id:e.pointerId};drag=null
 wall.classList.add('moving');itemsOnWall().forEach((p,i)=>updatePlacement(i));return true
}
function movePiece(e){
 if(!carry||carry.id!==e.pointerId)return false
 let dx=e.clientX-carry.x,dy=e.clientY-carry.y
 if(!carry.changed&&Math.hypot(dx,dy)<4)return true
 if(!carry.changed){remember();carry.changed=true}
 let [u,v,w,h,a]=carry.q
 ;(b.layout??={})[chosen]=limit([u+dx/z,v+dy/z,w,h,a]);updatePlacement(chosen);return true
}
function stopMove(){if(carry?.changed)save();carry=null;wall.classList.remove('moving');toolbar()}

const defaultTopics=topics.slice()
const titleOf=()=>b.heading||'Still Developing'
const motto=()=>b.motto||'Do What Excites'
function drawWords(){
 $('editor').hidden=b===linked
 document.querySelector('header h1').textContent=titleOf()
 document.title=titleOf()+' · 2027'
 function label(x,y,w,h,str,size=19,font='monospace',paper='#f5e7d0'){
  ctx.save();ctx.fillStyle=paper;ctx.fillRect(x,y,w,h);ctx.fillStyle='#302419'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=size+'px '+font
  let lines=str.split('\n');lines.forEach((l,j)=>ctx.fillText(l,x+w/2,y+h/2+(j-(lines.length-1)/2)*size*1.08,w-9));ctx.restore()
 }
 const positions=[[113,56,99,32],[646,55,118,31],[1164,55,122,32],[100,462,115,33],[601,508,113,32],[1184,468,156,33]]
 positions.forEach((p,i)=>{
  topics[i]=b.labels?.[i]||defaultTopics[i]
  themes.options[i+1].textContent=topics[i]
  if(topics[i]!==defaultTopics[i])label(...p,topics[i])
 })
 if(b.motto&&b.motto!=='Do What Excites'){
  ctx.save();ctx.translate(821,454);ctx.rotate(-.083)
  label(-89,-68,178,135,b.motto,33,'Caveat,Georgia','#ffedaa');ctx.restore()
 }
 if(b.strength)label(1169,324,161,57,b.strength,22,'Caveat,Georgia')
 if(b.money)label(1148,528,255,151,b.money,33,'Caveat,Georgia')
 label(397,100,146,49,b.sketch||'Sports\nBiomechanics',19,'Caveat,Georgia')
 if(b!==original)label(685,890,289,25,titleOf()+' · 2027 · '+b.name,15,'Georgia','#e7bd76')
}
const fields=[['heading','Board title','Still Developing'],['name','Your name','Eric Ji'],['motto','Center sticky note','Do What Excites'],['strength','Gym note','Bench 315 lb'],['money','Money note','Spend less,\nearn more'],['sketch','Sketch heading','Sports\nBiomechanics']]
const previousNotes=["My friends and I are building a sports biomechanics app. In 2027, I want to watch an athlete use it to spot something in their form and fix it on the next rep.",null,"I’d love to watch a pro try our app and hear what they notice that we missed.","I came to Purdue to study statistics. This year I want to use it to answer a question from the tennis court.",null,"My family’s experiences with health made me curious about medicine. I want to give myself a chance to find out if it fits.",null,"Three plates on each side. I want a photo from the day I finally get that rep.","I want a few meals I actually like making, even on a busy week.",null,null,"Pick a trail with a view of the fjords and make the trip happen.",null,null,"I want to be the person who gets the plan out of the group chat. And when I like someone, I want to ask them out.",null,null,null]
function sentence(value){
 const text=String(value??'').trim().replace(/^i(?=\s|['’]|$)/,'I').replace(/\bi(?=\s|['’]|$)/g,'I').replace(/^[a-z]/,c=>c.toUpperCase())
 if(!text||/[.!?…]["”’)]*$/.test(text))return text
 return text.replace(/[,;:]+$/,'')+'.'
}
function refreshDefaults(board){
 board.items.forEach((t,i)=>{
  if(!t)return
  if(previousNotes[i]&&t.note===previousNotes[i])t.note=reflections[i]
 })

 const show=board.items[12]
 if(show&&!show.pic&&!show.concertV1){show.color=true;show.concertV1=true}
 const old=[
 ['Club tennis gave me friends at Purdue. Now I want to bring our app to the courts and see if it helps someone fix their serve.','Ask teammates what they want to fix','Test a serve on court'],
 ['My friends and I want to launch our biomechanics app in 2027. I want a player to see what to change before their next rep.','Build the first prototype','Test with players']
 ]
 old.forEach(([note,...tasks],i)=>{
  const t=board.items[i];if(!t)return
  if(t.note===note)t.note=reflections[i]
  tasks.forEach((v,j)=>{if(t.tasks[j]===v)t.tasks[j]=steps[i].split('|')[j]})
 })
 if(board.items[2]?.title==='Work with tennis pros')board.items[2].title=titles[2]
 if(board.sketch==='Tennis Serve\nBiomechanics')board.sketch=''
 board.items.forEach(t=>{if(t)t.note=sentence(t.note)})
 for(const k in board.pinNotes)board.pinNotes[k]=sentence(board.pinNotes[k])
 return board
}
let currentRevision=null
async function restoreBoard(){
 let local=all.find(a=>a.primary)||all.find(a=>a.personalDraft)
 if(local)b=local
 if(!hosted)return
 try{
  const cloud=await api('latest')
  currentRevision=cloud.revision
  if(!cloud.revision||b===linked||b!==(local||original))return
  if(local?.revision===cloud.revision)return
  if(local&&!local.synced){say('Local edits kept. See Edit for your last saved board.');return}
  openCloudBoard(cloud)
 }catch{}
}
function openCloudBoard(cloud){
 const copy=cleanBoard(cloud)
 copy.revision=currentRevision=cloud.revision
 copy.synced=true;copy.primary=true;copy.personalDraft=true
 for(const a of all)if(a.primary||a.personalDraft){a.primary=a.personalDraft=false;db?.transaction('boards','readwrite').objectStore('boards').put(a)}
 all.push(copy);b=copy;save(true);paint();overview()
}
async function saveBoard(){
 const btn=$('saveBoard'),status=$('saveStatus'),target=b
 if(!own())return
 btn.disabled=true;status.textContent='Saving…'
 try{
  if(!hosted){backup();status.textContent='Backup downloaded. Import it on the private site to sync.';return}
  const before=JSON.stringify(target)
  const {revision,savedAt}=await api('latest','POST',{...target,revision:target.revision||null})
  currentRevision=revision
  const clean=JSON.stringify(target)===before
  target.revision=revision;target.synced=clean;target.primary=true
  for(const a of all)if(a!==target&&a.primary){a.primary=false;db?.transaction('boards','readwrite').objectStore('boards').put(a)}
  db?.transaction('boards','readwrite').objectStore('boards').put(target)
  status.textContent=clean?'Saved privately at '+new Date(savedAt).toLocaleTimeString():'You made more edits. Save again to include them.'
 }catch(e){status.textContent=e.message}finally{btn.disabled=false}
}

function boardEditor(){
 if(b===linked)return
 if(!own()){
  let draft=all.find(a=>a.personalDraft)
  if(!draft){draft=cleanBoard(original);draft.personalDraft=true;all.push(draft)}
  b=draft;save();paint()
 }
 toggleArrange(false)
 show('Edit board','<small>PRIVATE EDITOR</small><p id=saveStatus aria-live=polite>Edits stay in this browser. Save board to sync privately and make your text available to ChatGPT for future updates.</p><button class=dark id=saveBoard>Save board</button><button id=loadLatest>Open last save</button><hr><button id=words class=dark>Board text & headings</button><button onclick="playOrigin()">Opening portrait</button><button onclick="backup()">Save backup</button>'+
 topics.map((name,j)=>'<h3>'+esc(name)+'</h3>'+b.items.map((t,i)=>group(i)===j?'<button class=editRow onclick="edit('+i+',true)"><img alt="" src="'+(framed(t?.pic)||src(i))+'"><span>'+esc(t?.title||'Add goal')+'</span>›</button>':'').join('')).join(''))
 $('words').onclick=editWords
 $('saveBoard').onclick=saveBoard
 $('loadLatest').hidden=!hosted
 $('loadLatest').onclick=async()=>{try{const data=await api('latest');if(!data.revision){$('saveStatus').textContent='No board saved yet.';return}openCloudBoard(data);d.close()}catch(e){$('saveStatus').textContent=e.message}}
}
function editWords(){
 show('Board text',fields.map(([key,name,fallback],i)=>'<label class=inline>'+name+(i<2?'<input maxlength=32 id=w'+i+' value="'+esc(b[key]||fallback)+'">':'<textarea rows=2 maxlength=55 id=w'+i+'>'+esc(b[key]||fallback)+'</textarea>')+'</label>').join('')+'<h3>Section headings</h3>'+topics.map((v,i)=>'<label class=inline>'+esc(defaultTopics[i])+'<input maxlength=18 id=topic'+i+' value="'+esc(v)+'"></label>').join('')+'<button class=dark id=saveWords>Save text</button><button onclick="boardEditor()">Cancel</button>')
 $('saveWords').onclick=()=>{
  fields.forEach(([k,n,f],i)=>{let v=$('w'+i).value.trim().split(/\n/).slice(0,k==='sketch'||k==='strength'?2:3).join('\n');b[k]=v===f&&i>1?'':v||''})
  b.name=b.name||'My year';b.labels=topics.map((_,i)=>$('topic'+i).value.trim()||defaultTopics[i])
  save();paint();d.close();say('Text saved on this device')
 }
}
$('editor').onclick=boardEditor

function paint(){
 drawBacking()
 photos.forEach((r,i)=>{
 const {el,surface}=pieces[i],g=surface.getContext('2d'),w=surface.width/3,l=surface.height/3,t=b.items[i]
 g.setTransform(3,0,0,3,0,0);g.imageSmoothingQuality='high'

 el.setAttribute('aria-label',t?.title||'Add a goal in '+topics[group(i)])
 g.fillStyle='#fff6e6';g.fillRect(0,0,w,l)
 if(!t){g.fillStyle='#8e7759';g.font='26px Georgia';g.fillText('+',w/2-8,l/2);return}
 if(!t.pic&&!actual(t)&&t.paper){goalPaper(g,w,l,i,t);if(completed(t))ink(g,w,l,t);return}
 g.save();g.filter=filmFilter(t,i)
 const view=actual(t)||framed(t.pic);const [fallback,...area]=template(i);let im=view?image(view):fallback
 if(im.naturalWidth){let [u,v,iw,ih]=view?[0,0,im.width,im.height]:area
 let k=Math.max((w-12)/iw,(l-14)/ih),sw=(w-12)/k,sh=(l-14)/k
 g.drawImage(im,u+(iw-sw)/2,v+(ih-sh)*(t.pic===memories[i]&&t.pic?({0:.83,3:.31,4:.40,7:.5,9:.52,10:.60,12:.92,13:.5,14:.48,15:.52}[i]??.5):.5),sw,sh,6,6,w-12,l-14)}
 g.restore()
 if(completed(t))ink(g,w,l,t)
 })
 pins.forEach((r,i)=>{
 const [a,h,w,l]=r,{el,surface}=pieces[18+i],g=surface.getContext('2d')

 g.setTransform(4,0,0,4,0,0);el.setAttribute('aria-label',pinNames[i]+' pin');g.clearRect(0,0,w,l)
 if(b.pins[i]){let im=image(b.pins[i]);if(im.width){let k=Math.min(w/im.width,l/im.height);g.drawImage(im,(w-im.width*k)/2,(l-im.height*k)/2,im.width*k,im.height*k)}}
 else if(!b.empty)renderPin(g,i,a,h)
 else{g.fillStyle='white';g.font='22px Georgia';g.fillText('◇',w/2-7,l/2)}
 })
 drawWords()
 $('quick').innerHTML='<div class=caption><small>'+esc(b.name.toUpperCase())+' · 2027</small>'+esc(motto())+'</div><nav aria-label="Zoom to theme">'+topics.map((topic,i)=>'<button onclick="focusArea('+i+')">'+esc(topic)+'</button>').join('')+'</nav>'
 renderExtras();light();info.textContent='2027   /   '+b.name+(own()?' · Local copy':' · View only')
}
function move(){wall.classList.toggle('overview',z<=fit()*.98);liftPhoto(null);let a=stage.clientWidth,h=stage.clientHeight;x=W*z<a?(a-W*z)/2:Math.min(0,Math.max(a-W*z,x));y=H*z<h?(h-H*z)/2:Math.min(0,Math.max(h-H*z,y));wall.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'}
function fit(){return Math.min(stage.clientWidth/W,stage.clientHeight/H)}
function overview(){z=fit()*.975;move();themes.value=''}
function zoom(k,a=stage.clientWidth/2,h=stage.clientHeight/2){let old=z;z=Math.min(5,Math.max(fit()*.975,z*k));x=a-(a-x)*z/old;y=h-(h-y)*z/old;move()}
function focusArea(i){let [a,h,w,l]=areas[i];z=Math.min(stage.clientWidth/(w+20),stage.clientHeight/(l+20));x=stage.clientWidth/2-(a+w/2)*z;y=stage.clientHeight/2-(h+l/2)*z;move();themes.value=i;say('Tap a photo or goal to turn it over')}
themes.innerHTML='<option value="">Themes</option>'+topics.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')
themes.onchange=()=>themes.value===''?overview():focusArea(+themes.value)
home.onclick=overview;plus.onclick=()=>zoom(1.45);minus.onclick=()=>zoom(.69);onresize=overview
stage.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY-stage.offsetTop)}
let raised=null
function liftPhoto(el){
 if(raised===el)return
 raised?.classList.remove('over');raised=el;raised?.classList.add('over')
}
stage.addEventListener('pointerleave',()=>liftPhoto(null))
window.addEventListener('blur',()=>liftPhoto(null))
stage.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||e.buttons||d.open||opening.length)return
 liftPhoto(e.target.closest('.piece'))
})
stage.addEventListener('pointerover',e=>{
 if(e.pointerType!=='touch'&&!e.buttons&&!d.open&&!opening.length)liftPhoto(e.target.closest('.piece'))
})
stage.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')liftPhoto(e.target.closest('.piece'))})
stage.addEventListener('pointerup',e=>{if(e.pointerType==='touch')liftPhoto(null)})
stage.addEventListener('pointercancel',()=>liftPhoto(null))
let touches=new Map(),distance=0
function gap(){let [a,b]=touches.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
stage.onpointerdown=e=>{
 if(e.target===skip||e.target.closest('#tools,#quick'))return
 if(opening.length){endIntro();return}
 touches.set(e.pointerId,e)
 stage.setPointerCapture(e.pointerId)
 if(touches.size===2){if(carry)stopMove();drag=null;distance=gap();wall.classList.add('moving');return}
 if(startMove(e,e.target.closest('.piece')?.dataset.slot))return
 drag=[e.clientX,e.clientY,x,y,e.target.closest('.piece')?.dataset.slot]
}
stage.onpointermove=e=>{
 if(!touches.has(e.pointerId))return
 touches.set(e.pointerId,e)
 if(movePiece(e))return
 if(touches.size===2){let [p,q]=touches.values(),n=gap();zoom(n/distance,(p.x+q.x)/2,(p.y+q.y)/2-stage.offsetTop);distance=n;return}
 if(!drag||Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6)return
 wall.classList.add('moving')
 x=drag[2]+e.clientX-drag[0];y=drag[3]+e.clientY-drag[1];move()
}
stage.onpointercancel=e=>{if(carry)stopMove();drag=null;touches.delete(e.pointerId);wall.classList.remove('moving')}
stage.onpointerup=e=>{
 if(!touches.delete(e.pointerId))return
 if(carry){stopMove();return}
 wall.classList.remove('moving');if(!drag)return
 let slot=drag[4],click=Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<8;drag=null;if(!click)return
 let rect=wall.getBoundingClientRect(),a=(e.clientX-rect.left)*W/rect.width,h=(e.clientY-rect.top)*H/rect.height,hit=([u,v,w,l])=>a>=u&&a<=u+w&&h>=v&&h<=v+l
 if(+slot>=26)return pin(b.decor[slot-26],+slot)
 if(slot===undefined&&hit([725,370,210,170]))return boards()
 if(slot!==undefined&&(z>.36||+slot>=18))return +slot<18?card(+slot):pin(slot-18)
 let g=areas.findIndex(hit)
 if(g<0&&slot!==undefined&&+slot<18)g=group(+slot)
 if(g>=0)focusArea(g);else overview()
}
function show(title,html){if(opening.length)endIntro();liftPhoto(null);resetLift();content.innerHTML='<h2>'+esc(title)+'</h2><br>'+html;if(!d.open)d.showModal();content.scrollTop=0;if(sound){paper()}}
$('close').onclick=()=>d.close()
function upload(fn,refresh=true){let f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=async()=>{try{let im=await createImageBitmap(f.files[0]),s=Math.min(1,1200/Math.max(im.width,im.height)),t=document.createElement('canvas');t.width=im.width*s;t.height=im.height*s;t.getContext('2d').drawImage(im,0,0,t.width,t.height);fn(t.toDataURL('image/webp',.91));if(refresh){save();paint()}}catch{alert('Try a JPEG or PNG image.')}};f.click()}
function pin(i,slot=18+i){
 const extra=slot>=26,readOnly=b===linked
 const source=b===original?(all.find(a=>a.personalDraft)||b):b
 const note=source.pinNotes?.[slot]||''
 const preview=itemsOnWall()[slot].surface.toDataURL()
 show(pinNames[i],'<img class="pinPreview" alt="'+esc(pinNames[i])+'" src="'+preview+'">'+
 (readOnly?'<p class="pinStory">'+esc(note)+'</p>':
 '<label for="pinNote">About this pin</label><textarea id="pinNote" rows="3" maxlength="240" placeholder="Where did you get it? What does it mean to you?"></textarea><div class="pinActions"><small id="noteCount"></small><button class="dark" id="savePin">Save description</button></div><p class="desc">Saved to your copy in this browser.</p>'+
 (own()&&!extra?'<button id=replacePin>Replace pin</button><button id=restore>Reset pin</button>':'')))
 if(readOnly)return
 const field=$('pinNote')
 field.value=note
 field.oninput=()=>$('noteCount').textContent=field.value.length+' / 240'
 field.oninput()
 $('savePin').onclick=()=>{
  if(!db)return say('Storage unavailable. Please try again.')
  if(b===original){
   b=all.find(a=>a.personalDraft)||cleanBoard(original)
   if(!b.personalDraft){b.personalDraft=true;all.push(b)}
  }
  ;(b.pinNotes??={})[slot]=sentence(field.value)
  save();paint();d.close();say(field.value.trim()?'Pin description saved':'Description cleared')
 }
 if($('replacePin')){
  $('replacePin').onclick=()=>upload(u=>{b.pins[i]=u;d.close()})
  $('restore').onclick=()=>{b.pins[i]=null;save();paint();d.close()}
 }
}

function resetLift(){
 d.classList.remove('lift')
 d.getAnimations().filter(a=>a.id==='photo').forEach(a=>a.cancel())
}
d.addEventListener('close',()=>{if(!d.open)resetLift()})
function reveal(i){
 const rect=pieces[i].el.getBoundingClientRect(),[a,h,w,l]=[0,0,rect.width,rect.height],scale=1
 const dx=rect.left+w/2-innerWidth/2,dy=rect.top+l/2-innerHeight/2
 if(Math.abs(dx)>innerWidth/2||Math.abs(dy)>innerHeight/2)return
 d.style.setProperty('--photo','url("'+pieces[i].surface.toDataURL()+'")')
 d.classList.add('lift')
 const dw=d.offsetWidth,dh=d.offsetHeight
 const f=(offset,x,y,r,s,t)=>({offset,transform:'perspective(1500px) translate3d('+x+'px,'+y+'px,0) rotateY('+r+'deg) scale3d('+s+','+t+',1)'})
 const motion=d.animate([
 f(0,dx,dy,180,w*scale/dw,l*scale/dh),
 f(.35,dx*.23,dy*.23,143,.88,.88*l*dw/(w*dh)),
 f(.6,dx*.025,dy*.025,82,.96,.89),
 f(1,0,0,0,1,1)
 ],{duration:900,id:'photo',easing:'cubic-bezier(.32,.04,.24,1)'})
 motion.onfinish=()=>d.classList.remove('lift')
}
const completed=t=>t&&progress(t)===1
const actual=t=>completed(t)&&t.memory
let gymFrame
function framed(url){
 if(url!==memories[7])return url
 if(!gymFrame){
  const im=image(url),t=document.createElement('canvas')
  if(!im.naturalWidth)return url
  t.width=im.width;t.height=Math.floor(im.height*.42)
  t.getContext('2d').drawImage(im,0,-Math.floor(im.height*.327))
  gymFrame=t.toDataURL('image/webp',.95)
 }
 return gymFrame
}
const visibleImage=(t,i)=>actual(t)||framed(t.pic)||src(i)
const filmFilter=(t,i)=>i===12&&t.color&&!t.pic&&!actual(t)?'saturate(2) contrast(1.12) brightness(1.16)':t.color||completed(t)?'none':'saturate('+progress(t)+') sepia('+(.16*(1-progress(t)))+') contrast('+(.86+.14*progress(t))+')'
const stampDate=t=>t.date||''
function updateDate(t){
 if(!completed(t)){t.date='';return}
 if(!t.date)t.date=new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toUpperCase()
}
function ink(g,w,h,t){
 g.save();g.translate(11,h-25);g.rotate(-.048);g.fillStyle='#fff6e4ea';g.fillRect(0,0,102,19);g.lineWidth=1;g.strokeStyle=g.fillStyle='#983c23';g.strokeRect(1,1,100,17);g.font='bold 12px monospace';g.fillText('✓ '+stampDate(t),5,14,93);g.restore()
}
function compareHTML(t,i){
 return '<div class="pair"><figure><img alt="Original vision" src="'+(framed(t.pic)||src(i))+'"><figcaption>Vision</figcaption></figure><figure><img alt="Real memory" src="'+t.memory+'"><figcaption>Memory</figcaption></figure></div>'
}
function flashFilm(im){
 if(!im||matchMedia('(prefers-reduced-motion:reduce)').matches)return
 im.getAnimations().forEach(a=>a.cancel())
 im.animate([{opacity:.4,filter:'sepia(.8) saturate(.15) brightness(1.4) contrast(.65)'},{opacity:.9,filter:'sepia(.25) saturate(.6) brightness(1.1)'},{opacity:1,filter:'none'}],{duration:1300,easing:'ease-out'})
}
function attach(i,url){
 if(!own())return
 const t=b.items[i]
 if(completed(t))t.memory=url
 else t.pic=url
 save();paint();card(i)
 if(completed(t))flashFilm($('exposure'))
}
function card(i){
 const openingCard=!d.open,t=b.items[i]
 resetLift();if(!t)return own()?edit(i):undefined
 const list=t.tasks.map((task,j)=>'<p><input type=checkbox id="step'+j+'" aria-label="'+esc(task)+'" '+(t.done[j]?'checked ':'')+(own()?'':'disabled')+' onchange="tick('+i+','+j+',this.checked)"><label for="step'+j+'">'+esc(task)+'</label></p>').join('')
 show(t.title,'<small>'+esc(topics[group(i)].toUpperCase())+' · '+(i+1)+' / 18</small><div class="exposed"><img id=exposure alt="'+esc(t.title)+'" src="'+visibleImage(t,i)+'" style="filter:'+filmFilter(t,i)+'"><span id=stamp></span></div><div id=statusline aria-live=polite></div>'+list+'<div id=afterFilm></div><p class=reflection>'+esc(sentence(t.note))+'</p><div id=actions></div><button id=nextCard>Next photo</button>')
 $('nextCard').onclick=()=>card((i+1)%18)
 details(i)
 if(openingCard&&!matchMedia('(prefers-reduced-motion: reduce)').matches)reveal(i)
}
function details(i){
 const t=b.items[i],done=completed(t)
 $('stamp').textContent=done?'✓ '+stampDate(t):''
 $('statusline').textContent=own()?t.done.filter(Boolean).length+' of '+t.tasks.length+' milestones'+(done?' · Developed':''):(actual(t)?'Developed · '+stampDate(t):t.pic?'From my camera roll · 2027 goal':'Vision · 2027')
 $('afterFilm').innerHTML=(actual(t)?compareHTML(t,i):'')+(done&&own()?'<div class="writing"><label for=reflection>What do you want to remember?</label><textarea id=reflection rows=2 maxlength=1200 placeholder="Write a few words…">'+esc(sentence(t.reflection))+'</textarea><small>Saved with this board</small></div>':done&&t.reflection?'<p class=reflection>'+esc(sentence(t.reflection))+'</p>':'')
 if($('reflection'))$('reflection').oninput=e=>{t.reflection=e.target.value;save()}
 $('actions').innerHTML=own()?'<button class=dark id=replacePhoto>'+(done?(t.memory?'Change memory':'Add memory'):'Replace photo')+'</button><button id=fromRoll>From tray</button><button id=editDetails>Edit details</button>'+(actual(t)?'<button id=removeMemory>Remove memory</button>':''):''
 if(!own())return
 $('replacePhoto').onclick=()=>upload(url=>{if(b.items[i]===t)attach(i,url)},false)
 $('fromRoll').onclick=()=>tray(i)
 $('editDetails').onclick=()=>edit(i)
 if($('removeMemory'))$('removeMemory').onclick=()=>{if(confirm('Remove this memory and show the original vision?')){delete t.memory;save();paint();card(i)}}
}
function tick(i,j,v){
 if(!own())return
 const t=b.items[i],old=completed(t);t.done[j]=v;updateDate(t)
 save();paint()
 const im=$('exposure');im.getAnimations().forEach(a=>a.cancel())
 if(im.src!==visibleImage(t,i))im.src=visibleImage(t,i)
 im.style.filter=filmFilter(t,i);details(i)
 if(!old&&completed(t)){flashFilm(im);if(sound)paper()}
}

function edit(i,fromEditor=false){if(!own())return;let t=b.items[i]||{tasks:[]},photo=t.pic;show('Edit photo & text','<img id=editPreview alt="Vision photo" src="'+(framed(photo)||src(i))+'"><button id=swap>Change image</button><button id=resetImage>Use template</button>'+'<label>Goal<input id=goal maxlength=65 value="'+esc(t.title)+'"></label><label>Milestones · one per line<textarea rows=4 id=tasks>'+esc(t.tasks.join('\n'))+'</textarea></label><label>Reflection<textarea id=note>'+esc(sentence(t.note))+'</textarea></label><p><input type=checkbox id=color '+(t.color?'checked':'')+'>Existing memory · full color</p><button class=dark id=commit>Save card</button>')
$('swap').onclick=()=>upload(url=>{if(!$('editPreview'))return;photo=url;$('editPreview').src=url;$('color').checked=true},false)
$('resetImage').onclick=()=>{photo=undefined;$('editPreview').src=src(i);$('color').checked=i===12}
if(fromEditor)$('commit').insertAdjacentHTML('afterend','<button onclick="boardEditor()">Cancel</button>')
$('commit').onclick=()=>{let a=$('tasks').value.split('\n').map(s=>s.trim()).filter(Boolean);if(!a.length||!goal.value.trim())return alert('Enter a goal and at least one milestone.');let r=b.items[i]={...t,pic:photo,paper:photo?false:t.paper,title:goal.value.trim(),tasks:a,done:a.map((s,i)=>!!t.done?.[s===t.tasks[i]?i:t.tasks.indexOf(s)]),note:sentence(note.value),color:color.checked};updateDate(r);save();paint();if(fromEditor)boardEditor();else card(i)}}
function start(){show('The Darkroom','<label>Board name<input maxlength=32 id=who placeholder="Your name"></label><p>Start a board in this browser. Each milestone brings a little color back into your photos.</p><button onclick="make(3)">Edit a copy of Eric’s goals</button><button onclick="make(0)">Use the six themed clusters</button><button onclick="make(1)">Empty photo slots</button><button onclick="make(2)">Guide me</button>')}
function make(mode){toggleArrange(false);historyBack=[];historyForward=[];let n=who.value.trim()||'My year';b={id:Date.now(),name:n,items:Array(18).fill(null),pins:[],empty:mode===1};if(mode===0)b.items=original.items.map((t,i)=>({title:topics[group(i)]+' goal',tasks:['Choose a goal','Take the first step','Document it'],done:[],paper:false}));if(mode===3)b.items=original.items.map((t,i)=>t?{title:t.title,tasks:[...t.tasks],done:[],color:false,paper:false}:null);all.push(b);save();paint();overview();d.close();if(mode===2)guide(0);else say('Open a photo to start your checklist')}
const prompts=[
 ['What will you build?','A product, a project or a skill','Sketch the smallest version','Try it with someone','Share a finished version','your workspace on launch day'],
 ['What do you want to learn?','Something worth studying','Pick a resource','Finish the first lesson','Teach someone what you learned','a notebook full of your own work'],
 ['How do you want to feel?','A routine or a fitness milestone','Record a starting point','Schedule regular practice','Compare your progress','your last session of the year'],
 ['Where do you want to go?','A concert, a trip or a new place','Choose a date','Work out the cost','Take a photo there','a ticket and a view you want to remember'],
 ['Who do you want to see more often?','A person or community','Send an invitation','Make a plan','Put the next date on the calendar','a candid photo together'],
 ['What would give you more freedom?','A savings or income goal','Write down your starting point','Set a monthly target','Review what changed','a handwritten goal with a date']
]

function guide(g){
 if(g===6){d.close();say('Open a card to add a vision photo.');return}
 const i=[0,3,7,10,13,16][g],p=prompts[g]
 show('The Darkroom','<small>'+topics[g].toUpperCase()+' · '+(g+1)+' OF 6</small><p>'+p[0]+'</p><label class=inline>Your goal<input maxlength=80 id=answer placeholder="'+p[1]+'"></label><label class=inline>First step this week<input maxlength=110 id=first placeholder="'+p[2]+'"></label><button id=suggest>Suggest milestones</button><button id=ai>On-device AI</button><div id=proposals></div><button class=dark id=next>Save & continue</button><button onclick="guide('+(g+1)+')">Skip</button>')
 function preview(lines,scene){
  $('proposals').innerHTML='<label class=inline>Milestones · edit one per line<textarea rows=4 id=marks>'+esc(lines.join('\n'))+'</textarea></label><label class=inline>Photo idea<input id=scene value="'+esc(scene)+'"></label>'
 }
 $('suggest').onclick=()=>preview([first.value.trim()||p[2],p[3],p[4]],p[5])
 $('ai').onclick=async()=>{
  const slot=$('proposals'),goal=answer.value.trim()
  if(!goal){answer.focus();return}
  const prompt='Help me plan my 2027 goal: '+goal+'. My first step: '+first.value+'. Give exactly three short concrete milestones and one specific photo idea. Return four plain lines without headings.'
  slot.textContent='Checking this browser for a local model…'
  try{
   const api=window.LanguageModel
   if(!api||await api.availability()!=='available')throw Error()
   let model=await api.create()
   let lines
   try{lines=(await model.prompt(prompt)).split('\n').map(s=>s.trim()).filter(Boolean)}finally{model.destroy()}
   if(lines.length<4)throw Error()
   if(slot===$('proposals'))preview(lines.slice(0,3),lines[3])
  }catch{
   if(slot!==$('proposals'))return
   preview([first.value.trim()||p[2],p[3],p[4]],p[5])
   slot.insertAdjacentHTML('afterbegin','<p class=desc>This browser has no ready local model. These are editable starter ideas. For AI suggestions, copy this prompt into ChatGPT and paste its four lines below.</p><textarea id=aiText rows=4>'+esc(prompt)+'</textarea><button id=copyPrompt>Copy prompt</button><button id=applyAnswer>Use four lines</button>')
   $('copyPrompt').onclick=()=>copyText(prompt,$('aiText'))
   $('applyAnswer').onclick=()=>{const a=$('aiText').value.split('\n').filter(s=>s.trim());if(a.length<4)return alert('Paste three milestones and a photo idea on separate lines.');preview(a.slice(0,3),a[3])}
  }
 }
 $('next').onclick=()=>{
  const title=answer.value.trim()
  if(!title){answer.focus();return}
  let tasks=$('marks')?$('marks').value.split('\n').map(x=>x.trim()).filter(Boolean):[first.value.trim()||p[2],p[3],p[4]]
  if(!tasks.length)return alert('Keep at least one milestone.')
  b.items[i]={title,tasks,done:[],paper:true,note:'Photo idea · '+($('scene')?.value||p[5])}
  save();paint();guide(g+1)
 }
}
async function copyText(value,field){
 try{await navigator.clipboard.writeText(value);field.select()}catch{field.select();document.execCommand('copy')}
}

function use(i){toggleArrange(false);historyBack=[];historyForward=[];b=i<0?original:all[i];paint();overview();d.close()}
function boards(){show(titleOf(),'<p>'+esc(motto())+' · 2027</p><button onclick="tray()">Photo tray</button><button onclick="playOrigin()">Opening portrait</button><button onclick="cloudMenu()">Cloud &amp; sharing</button><button onclick="loadBackup()">Import backup</button><button onclick="use(-1)">Eric Ji · View only</button>'+all.map((a,i)=>'<button onclick="use('+i+')">'+esc(a.name)+'</button>').join('')+'<p>Choose a theme to zoom in. Drag to explore. Select a photo to flip it or a pin to replace it on your copy.</p><button onclick="sound=!sound;boards()">Sound · '+(sound?'on':'off')+'</button><hr>'+topics.map((s,g)=>'<details><summary>'+esc(s)+'</summary>'+photos.map((r,i)=>group(i)==g?'<button onclick="card('+i+')">'+esc(b.items[i]?.title||'Add photo goal')+'</button>':'').join('')+'</details>').join(''))}
menu.onclick=boards;create.onclick=start
function saveBlob(blob,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function ready(){
 const photosUsed=b.items.filter(Boolean).map(t=>actual(t)||t.pic).concat(b.pins).filter(Boolean)
 await Promise.all(photosUsed.map(url=>image(url).decode().catch(()=>{})));paint()
}
function exportMenu(){
 show('Keep a copy','<small>STILL DEVELOPING · 2027</small><p>Choose a format for '+esc(b.name)+'.</p><button class=action onclick="download()">Board PNG · original size</button><button class=action onclick="wallpaper(false)">Desktop wallpaper · 3840 × 2160</button><button class=action onclick="wallpaper(true)">Phone wallpaper · 1440 × 3120</button><button class=action onclick="book()">Photo album · Print / PDF</button>'+(own()?'<button class=action onclick="backup()">Save editable backup</button><button class=action onclick="cloudMenu()">Cloud &amp; sharing</button>':'')+'<small id=exportStatus></small>')
}
out.onclick=exportMenu
async function download(){await ready();snapshot(true).toBlob(blob=>saveBlob(blob,'Still-Developing-2027.png'))}
async function wallpaper(phone){
 await ready();const t=document.createElement('canvas'),g=t.getContext('2d'),board=snapshot(true)
 t.width=phone?1440:3840;t.height=phone?3120:2160
 if(!phone)g.drawImage(board,0,0,t.width,t.height)
 else{
  g.fillStyle='#efe6d7';g.fillRect(0,0,t.width,t.height);g.fillStyle='#352e23';g.textAlign='center'
  g.font='italic 116px Georgia';g.fillText(titleOf(),720,520,1320)
  g.font='34px monospace';g.fillText('2 0 2 7',720,613)
  g.save();g.shadowColor='#30180255';g.shadowBlur=30;g.shadowOffsetY=12;g.drawImage(board,36,725,1368,770);g.restore()
  const photosUsed=b.items.map((t,i)=>t&&!b.hide?.[i]?i:-1).filter(i=>i>=0).sort((a,c)=>Number(!!(b.items[c].pic||actual(b.items[c])))-Number(!!(b.items[a].pic||actual(b.items[a])))).slice(0,6)
  photosUsed.forEach((i,j)=>{const im=pieces[i].surface,k=Math.min(410/im.width,370/im.height)
   g.save();g.translate(265+j%3*455,1810+Math.floor(j/3)*430);g.rotate((j%2?1:-1)*.035);g.shadowColor='#30180255';g.shadowBlur=16;g.shadowOffsetY=7;g.drawImage(im,-im.width*k/2,-im.height*k/2,im.width*k,im.height*k);g.restore()})
  g.font='500 110px Caveat';g.fillText(motto().replaceAll('\n',' '),720,2660,1300)
 }
 t.toBlob(blob=>saveBlob(blob,phone?'Still-Developing-Phone.png':'Still-Developing-Desktop.png'))
}
async function book(){
 await ready()
 const rows=b.items.map((t,i)=>t&&!b.hide?.[i]?{t,i}:null).filter(Boolean)
 album.innerHTML='<section><small>2027 · PHOTO ALBUM</small><h1>'+esc(titleOf())+'</h1><p>'+esc(b.name)+'</p><img src="'+snapshot()+'"><p class=journal>'+esc(motto())+'</p><p>'+rows.filter(v=>completed(v.t)).length+' of '+rows.length+' goals developed</p></section>'+rows.map(({t,i},n)=>'<section><small>'+esc(topics[group(i)])+' &nbsp; / &nbsp; '+esc(t.date||'2027')+'</small><h2>'+esc(t.title)+'</h2>'+(actual(t)?compareHTML(t,i):'<img style="filter:'+filmFilter(t,i)+'" src="'+(framed(t.pic)||src(i))+'">')+t.tasks.map((s,j)=>'<p>'+(t.done[j]?'✓ ':'○ ')+esc(s)+'</p>').join('')+'<p>'+esc(sentence(t.note))+'</p><p class=journal>'+esc(completed(t)?sentence(t.reflection):'')+'</p>'+(n===rows.length-1?'<div class=end>The year is over. You’re still developing.</div>':'')+'</section>').join('')
 await Promise.all([...album.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));d.close();setTimeout(()=>print(),120)
}

let linked=null
const hosted=location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname)
function backup(){if(own())saveBlob(new Blob([JSON.stringify(b)],{type:'application/json'}),'Still-Developing-backup.json')}
function cleanBoard(raw){
 const pick=(s,n=2000)=>String(s??'').slice(0,n)
 const data=s=>typeof s==='string'&&/^data:image\/(jpeg|webp|png);base64,[a-zA-Z0-9+/=]+$/.test(s)?s:undefined
 if(!Array.isArray(raw?.items)||raw.items.length!==18)throw Error('Choose a Still Developing board backup.')
 const result={name:pick(raw.name,32)||'My year',id:Date.now(),empty:!!raw.empty,items:raw.items.map(t=>{
  if(!t)return null
  if(!Array.isArray(t.tasks)||!t.tasks.length)throw Error('Missing milestones.')
  const tasks=t.tasks.slice(0,80).map(s=>pick(s,340))
  return {concertV1:!!t.concertV1,title:pick(t.title,180),tasks,done:tasks.map((_,j)=>!!t.done?.[j]),note:pick(t.note),reflection:pick(t.reflection),color:!!t.color,paper:!!t.paper,pic:data(t.pic),memory:data(t.memory),date:pick(t.date,40)}
 }),pins:pins.map((_,i)=>data(raw.pins?.[i])),decor:[],pinNotes:{},layout:{},hide:{}}
 if(Array.isArray(raw.decor))result.decor=raw.decor.filter(v=>Number.isInteger(v)&&v>=0&&v<collection.length).slice(0,40)
 for(let i=0;i<26+result.decor.length;i++){
  if(i>=18&&raw.pinNotes?.[i])result.pinNotes[i]=pick(raw.pinNotes[i],240);const q=raw.layout?.[i]
  if(Array.isArray(q)&&q.length===5&&q.every(Number.isFinite)&&q[2]>0&&q[2]<=600&&q[3]>0&&q[3]<=600)result.layout[i]=limit(q)
  if(raw.hide?.[i])result.hide[i]=true
 }
 for(const [k] of fields)if(k!=='name')result[k]=pick(raw[k],60)
 result.labels=defaultTopics.map((v,i)=>pick(raw.labels?.[i],18)||v)
 return refreshDefaults(result)
}
function loadBackup(){
 const input=document.createElement('input');input.type='file';input.accept='.json'
 input.onchange=async()=>{try{const copy=cleanBoard(JSON.parse(await input.files[0].text()));all.push(copy);use(all.length-1);save();say('Backup opened as a new copy.')}catch(e){alert('Unable to open this board. '+e.message)}};input.click()
}
async function api(path,method='GET',value){
 const r=await fetch('/api/'+path,{method,headers:{'Content-Type':'application/json','X-Board':'2027'},body:value?JSON.stringify(value):undefined})
 if(!r.ok)throw Error(r.status===409?'Newer edits are saved. Open last save before making more changes. Your local copy is under Boards.':r.status===401?'Sign in to use cloud storage.':r.status===404?'No saved copy found.':r.status===413?'This board is over 20 MB. Save an editable backup.':'Cloud storage is unavailable. Your local copy is still here.')
 return r.json()
}
async function cloudMenu(){
 show('Cloud & sharing','<p>Back up this board to your signed-in account. Opening a backup makes a new local copy.</p><div id=cloudUI>Checking availability…</div><button onclick="loadBackup()">Import backup</button>'+(own()?'<button onclick="backup()">Save backup</button>':''))
 const area=$('cloudUI')
 if(!hosted){area.textContent='Cloud features are available on the hosted site. Use a backup to move your work between devices.';return}
 try{
 const state=await api('account')
 if(!state.signed){area.innerHTML='<a target="_top" href="/signin-with-chatgpt?return_to=%2F">Sign in with ChatGPT</a>';return}
 area.innerHTML=(own()?'<button class=dark id=cloudSave>Back up this board</button><button id=cloudShare>Create view-only link</button><p class=desc>Links include the board’s photos, pin descriptions and reflections. Only people with site access can open them. Your tray stays on this device.</p>':'')+'<div id=cloudMsg></div><hr><small>SAVED COPIES & LINKS</small>'
 function run(button,f){button.onclick=async()=>{button.disabled=true;try{await f()}catch(e){if($('cloudMsg'))$('cloudMsg').textContent=e.message}finally{button.disabled=false}}}
 if(own()){
  run($('cloudSave'),async()=>{await api('save','POST',b);await cloudMenu()})
  run($('cloudShare'),async()=>{let r=await api('share','POST',b);await cloudMenu();linkField(r.key)})
 }
 if(!state.rows.length)area.insertAdjacentHTML('beforeend','<p>No backups yet.</p>')
 state.rows.forEach(row=>{
  const div=document.createElement('div');div.innerHTML='<p>'+esc(row.name)+' · '+esc(new Date(row.time).toLocaleDateString())+'</p><button>'+(row.shared?'View link':'Open copy')+'</button><button>'+(row.shared?'Revoke':'Delete')+'</button>';area.append(div)
  run(div.children[1],async()=>{if(row.shared)return linkField(row.key);const obj=cleanBoard(await api('copy/'+row.key));all.push(obj);use(all.length-1);save()})
  run(div.children[2],async()=>{if(confirm(row.shared?'Revoke this link?':'Delete this cloud snapshot?')){await api('copy/'+row.key,'DELETE');await cloudMenu()}})
 })
 }catch(e){area.textContent=e.message}
}
function linkField(key){
 const text=location.origin+'/?view='+key
 $('cloudMsg').innerHTML='<input id=sharedLink readonly><button id=copyURL>Copy link</button>'
 $('sharedLink').value=text;$('copyURL').onclick=()=>copyText(text,$('sharedLink'));content.scrollTop=0
}
async function openLink(){
 const key=new URLSearchParams(location.search).get('view')
 if(!hosted||!key)return false
 try{linked=cleanBoard(await api('view/'+encodeURIComponent(key)));b=linked;paint();overview();say('Shared board · View only')}
 catch{show('Board unavailable','<p>The link may have expired or been revoked.</p><button onclick="use(-1)">Open the original board</button>')}
 return true
}

let audioCtx,opening=[]
function paper(){
 if(!sound||!window.AudioContext)return
 const ac=audioCtx??=new AudioContext(),buf=ac.createBuffer(1,Math.round(ac.sampleRate*.13),ac.sampleRate),data=buf.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=(Math.random()-.5)*Math.sin(Math.PI*i/data.length)*.065
 const node=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1700;node.buffer=buf;node.connect(filter).connect(ac.destination);node.start()
}
function endIntro(){
 const cover=$('origin')
 if(!cover)return;wall.inert=false
 clearTimeout(cover.delay);opening.forEach(a=>a.cancel());opening=[];cover.remove();skip.hidden=true
}
function playOrigin(){
 endIntro()
 if(d.open)d.close()
 overview()
 const cover=document.createElement('div')
 cover.id='origin'
 cover.innerHTML='<div class="print"><button id="physical" aria-label="Add portrait"></button><div id="portraitTools"></div></div><div class="originText"><small>'+esc(b.name.toUpperCase())+' &nbsp; / &nbsp; 2027</small><h2>'+esc(titleOf())+'</h2><p>I collect pins from places I’ve been.<br>This year, I’m making room for places I want to go.</p><button class="dark" id="enterYear">Explore 2027</button></div>'
 stage.insertBefore(cover,skip);wall.inert=true
 const frame=$('physical'),tools=$('portraitTools'),storageKey='sd:portrait-v1'
 const defaultPortrait='data:image/webp;base64,{{portrait.webp}}';let portrait=defaultPortrait
 try{portrait=localStorage.getItem(storageKey)??defaultPortrait}catch{}
 function drawPortrait(){
  frame.replaceChildren();tools.replaceChildren()
  frame.setAttribute('aria-label',portrait?'Change portrait':'Add portrait')
  if(portrait){
   const im=new Image();im.src=portrait;if(portrait===defaultPortrait)im.style.cssText='object-fit:cover;object-position:50% 23%';im.alt='Opening portrait';frame.append(im)
   const change=document.createElement('button'),remove=document.createElement('button')
   change.textContent='Change';change.onclick=()=>frame.click()
   remove.textContent='Remove';remove.onclick=()=>{try{localStorage.setItem(storageKey,'')}catch{}portrait='';drawPortrait()}
   tools.append(change,remove)
  }else{frame.innerHTML='<div class="initial">'+esc(b.name.split(/\s+/).slice(0,2).map(a=>a[0]).join('').toUpperCase())+'<span>'+esc(motto().toUpperCase())+'</span></div>';tools.textContent='Add portrait · this device'}
 }
 frame.onclick=()=>{clearTimeout(cover.delay);upload(url=>{
  portrait=url;drawPortrait()
  try{localStorage.setItem(storageKey,url)}catch{tools.append(' Preview only')}
 },false)}
 drawPortrait()
 skip.hidden=true
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function enter(){
  clearTimeout(cover.delay)
  if(reduce){endIntro();return}
  if(cover.leaving)return
  cover.leaving=true
  const fade=cover.animate([{opacity:1},{opacity:0}],{duration:740,easing:'ease-in-out',fill:'forwards'})
  opening.push(fade);fade.onfinish=endIntro
 }
 $('enterYear').onclick=enter
 cover.onpointerdown=e=>e.stopPropagation()
 cover.onwheel=e=>{e.stopPropagation();e.preventDefault()}
 if(portrait&&portrait!==defaultPortrait&&!reduce)cover.delay=setTimeout(enter,4650)
 opening=[{cancel:()=>clearTimeout(cover.delay)}]
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')endIntro()})
document.addEventListener('pointerdown',e=>{if(!stage.contains(e.target))endIntro()})
stage.addEventListener('wheel',endIntro)
const rollDB=new Promise(resolve=>{
 let r=indexedDB.open('still2027-photos',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('roll',{keyPath:'id',autoIncrement:true})
 r.onsuccess=()=>resolve(r.result)
 r.onerror=()=>resolve(null)
})
let importing=false,report='',picking=null
async function rollOp(type,arg){
 const db=await rollDB
 if(!db)throw Error('Storage unavailable')
 return new Promise((ok,bad)=>{
 const tr=db.transaction('roll',type==='getAll'?'readonly':'readwrite')
 const store=tr.objectStore('roll'),q=type==='getAll'?store.getAll():store[type](arg)
 tr.oncomplete=()=>ok(q.result)
 tr.onabort=()=>bad(tr.error)
 })
}
async function addBatch(list){
 if(importing||!list.length)return
 importing=true;let added=0,missed=0
 for(const f of list){
 let bitmap
 try{
 bitmap=await createImageBitmap(f)
 const k=Math.min(1,1600/Math.max(bitmap.width,bitmap.height)),cv=document.createElement('canvas')
 cv.width=Math.max(1,Math.round(bitmap.width*k));cv.height=Math.max(1,Math.round(bitmap.height*k))
 const g=cv.getContext('2d');g.drawImage(bitmap,0,0,cv.width,cv.height)
 let url=cv.toDataURL('image/webp',.92)
 const ratio=Math.min(1,280/Math.max(cv.width,cv.height));cv.width=Math.max(1,Math.round(cv.width*ratio));cv.height=Math.max(1,Math.round(cv.height*ratio))
 g.drawImage(bitmap,0,0,cv.width,cv.height)
 await rollOp('add',{url,thumb:cv.toDataURL('image/webp',.83)});added++
 }catch{missed++}finally{bitmap?.close()}
 report='Saved '+added+' of '+list.length+(missed?' · '+missed+' failed. Try JPEG or PNG and check free space.':'')
 if($('rollStatus'))$('rollStatus').textContent=report
 }
 importing=false;if(d.open&&$('rollGrid'))tray(picking)
}
async function tray(slot=null){
 picking=slot
 let rows
 try{rows=await rollOp('getAll')}catch{show('Photo tray','Local storage is unavailable. Open the downloaded file in a regular browser window.');return}
 const pages=Math.ceil(rows.length/24)
 show('Photo tray','<small>'+rows.length+' PHOTOS · THIS BROWSER ONLY</small><p>'+(slot===null?'Collect photos now. Decide where they go later. Keep the originals on your device.':'Choose a photo for '+esc(b.items[slot].title)+'.')+'</p><button class=dark id=batch '+(importing?'disabled':'')+'>Add photos</button><input id=files type=file accept="image/*" multiple hidden style="display:none">'+Array.from({length:pages},(_,j)=>'<button data-sheet="'+j+'">Save contact sheet'+(pages>1?' '+(j+1):'')+'</button>').join('')+'<p role=status id=rollStatus>'+esc(report)+'</p><div id=rollGrid>'+rows.map(r=>'<button data-photo="'+r.id+'"><img loading=lazy src="'+r.thumb+'" alt="Photo '+r.id+'"><small>#'+r.id+'</small></button>').join('')+'</div>')
 $('batch').onclick=()=>$('files').click()
 $('files').onchange=e=>{$('batch').disabled=true;addBatch(Array.from(e.target.files))}
 content.querySelectorAll('[data-sheet]').forEach(el=>el.onclick=()=>{let page=+el.dataset.sheet;contact(rows.slice(24*page,24*page+24),page)})
 content.querySelectorAll('[data-photo]').forEach(el=>el.onclick=()=>{
 let row=rows.find(r=>r.id===+el.dataset.photo)
 show('Photo #'+row.id,'<img style="height:auto;max-height:50dvh" src="'+row.url+'" alt="Selected photo"><button id=backRoll>Back to tray</button>'+(slot!==null&&own()?'<button id=chooseRoll class=dark>Use on card</button>':'')+'<button id=removeRoll>Remove from tray</button>')
 $('backRoll').onclick=()=>tray(slot)
 if($('chooseRoll'))$('chooseRoll').onclick=()=>{attach(slot,row.url)}
 $('removeRoll').onclick=async()=>{if(confirm('Remove photo #'+row.id+' from this tray? Existing cards will keep their copies.')){await rollOp('delete',row.id);report='';tray(slot)}}
 })
}
async function contact(rows,page){
 const sheet=document.createElement('canvas'),g=sheet.getContext('2d'),cols=Math.min(rows.length,4)
 sheet.width=cols*400+48;sheet.height=120+Math.ceil(rows.length/cols)*410
 g.fillStyle='#f7f1e4';g.fillRect(0,0,sheet.width,sheet.height);g.fillStyle='#362c22';g.font='italic 38px Georgia';g.fillText('Still Developing   /   2027',32,64)
 for(let i=0;i<rows.length;i++){
 const row=rows[i],im=new Image();im.src=row.url;await im.decode()
 let x=36+i%cols*400,y=98+Math.floor(i/cols)*410,k=Math.min(376/im.width,350/im.height)
 g.drawImage(im,x+(376-im.width*k)/2,y+(350-im.height*k)/2,im.width*k,im.height*k)
 g.font='24px monospace';g.fillText('#'+row.id,x,y+382)
 }
 sheet.toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Still-Developing-Photos-'+(page+1)+'.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)},'image/jpeg',.92)
}
$('trayBtn').onclick=()=>tray()

const readyPhotos=Object.values(memories).map(url=>{const im=imgs[url]=new Image();im.src=url;return im.decode()})
Promise.all([loaded,detailsSheet.decode(),base.decode(),concert.decode(),sports.decode(),scenes.decode(),sheet.decode(),second.decode(),logo.decode(),document.fonts.load('500 30px Caveat'),...readyPhotos]).then(async()=>{
 wall.style.transition='none';paint();overview();wall.getBoundingClientRect();wall.style.transition=''

 if(!(await openLink())&&!d.open){await restoreBoard();paint();if(!d.open)playOrigin()}
})
