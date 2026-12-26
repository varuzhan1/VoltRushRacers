'use strict';
const T=THREE,$=id=>document.getElementById(id),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),PI=Math.PI,TAU=2*PI,sin=Math.sin,cos=Math.cos,clip=(x,a,b)=>Math.min(b,Math.max(a,x)),mod=(x,n)=>(x%n+n)%n,mix=(a,b,f)=>a+(b-a)*f;
const themes=[
['Лазурная бухта',0x69cfff,0xb6f6ff,0x11b6c5,0xff624a,0x096b79,0x48ce99,0x324661,[[0,0,0],[0,1,94],[-56,6,148],[-145,13,128],[-167,5,49],[-110,3,-18],[-137,6,-106],[-70,11,-166],[15,1,-114]]],
['Янтарный перевал',0xff9862,0xffe2a5,0xf09048,0xffb72e,0x9c3c46,0xe86740,0x433951,[[0,0,0],[0,2,90],[63,15,168],[132,9,114],[100,5,38],[181,14,-14],[150,8,-102],[73,2,-105],[53,5,-167],[-25,10,-121]]],
['Полярные огни',0x19164e,0x777bdb,0x24275e,0x50efef,0x393e9d,0xb45af7,0x262553,[[0,0,0],[0,6,84],[-56,9,145],[-127,14,78],[-81,6,-5],[-138,12,-69],[-153,7,-156],[-66,3,-200],[22,5,-137],[79,12,-73],[35,1,-44]]]];
const drivers=[['Зипп',0x00ceca,0xfffc79,0.94,1.1],['Векса',0xff4268,0x97fbff,1.04,.96],['Таро',0xffab13,0x582762,1,1],['Флакс',0x9654fa,0x64fff6,1.02,.99],['Нори',0xaadd32,0xff5678,1,1],['Брума',0x6599ff,0xffc542,1,1]];
themes.push(
['Сады ветра',0xa3c5ff,0xffe3ef,0x8cb5dd,0xff8cbb,0x603968,0xffa4cd,0x434056,[[0,0,0],[0,3,80],[-35,10,136],[-120,11,136],[-190,6,97],[-186,4,26],[-86,12,-9],[-57,14,-70],[-100,4,-136],[-60,1,-205],[41,0,-187],[74,5,-101]]],
['Ледяной пролив',0x65b6ed,0xedffff,0x268ac1,0x3ed5ff,0x5078b4,0xc7faff,0x527999,[[0,0,0],[0,1,80],[61,2,147],[169,2,115],[200,7,13],[149,10,-39],[87,2,20],[35,1,-31],[96,9,-111],[72,4,-185],[-14,1,-171],[-42,5,-103]]],
['Лавовый разлом',0x782145,0xff9863,0xff4d1c,0xffab26,0x442344,0xb04127,0x302940,[[0,0,0],[0,11,111],[-80,18,150],[-149,9,73],[-95,6,0],[-132,3,-40],[-198,5,20],[-253,8,-16],[-209,16,-111],[-96,5,-161],[-2,1,-90]]],
['Архипелаг грёз',0x3959bb,0xf5a4ee,0x935ce1,0xffc844,0x523592,0xff79db,0x393569,[[0,0,0],[0,9,96],[75,17,156],[110,19,83],[180,8,84],[248,15,16],[190,4,-90],[129,3,-58],[96,12,-124],[27,20,-171],[-48,8,-112]]],
['Медные дюны',0xe8b372,0xfff5b2,0xdd894d,0xfaa13f,0x9e4726,0xc87531,0x61414a,[[0,0,0],[0,2,144],[-49,16,205],[-134,5,190],[-158,1,86],[-103,0,28],[-138,11,-28],[-196,15,-109],[-128,6,-147],[-58,2,-87],[-1,5,-162],[78,8,-145],[65,5,-69]]],
['Орбита Омега',0x160f39,0x45327d,0x100d31,0xcd5aff,0x45416c,0x796fb6,0x282846,[[0,0,0],[0,0,99],[-37,7,157],[-111,4,138],[-118,0,31],[-186,6,-17],[-235,19,57],[-309,9,21],[-281,0,-64],[-202,4,-147],[-153,12,-89],[-85,17,-154],[-18,8,-131],[44,3,-93]]],
['Грозовой хребет',0x264360,0x86acb7,0x124561,0xe6ff43,0x224160,0x16a597,0x293548,[[0,0,0],[0,10,95],[72,6,160],[130,19,97],[205,10,154],[278,0,92],[235,1,23],[126,7,22],[110,13,-46],[190,2,-131],[111,5,-196],[58,20,-124],[-32,8,-176],[-70,1,-87]]]);
drivers.push(['Соль',0xfb6c29,0xffdf71,1.04,.97],['Ива',0x37d49d,0x7d3473,.99,1.1],['Кай',0x5068f5,0xff9950,1.03,1.02],['Мико',0xe83f9e,0xa9f84b,1.01,1.1]);
const bio=[
['Геккон','Ловкач','Спарк','Молния','Мгновенный разгон до 176 км/ч'],
['Фенек','Авантюристка','Комета','Форсаж','Турбо на 3,8 секунды'],
['Броненосец','Упрямец','Бастион','Панцирь','6 секунд защиты от препятствий'],
['Аксолотль','Мечтатель','Пульсар','Магнит','Собирает кристаллы со всей дороги'],
['Красная панда','Стратег','Бамбук','Перезарядка','Восстанавливает 55 энергии'],
['Полярная сова','Спокойствие','Перо','Полёт','Перелетает через препятствия'],
['Огненный тритон','Задира','Магма','Волна','Замедляет ближайших соперников'],
['Лягушка','Непоседа','Кувшинка','Прыжок','Прыжок с ускорением при взлёте'],
['Касатка','Смельчак','Прилив','Таран','Защита и ускорение на 2,5 секунды'],
['Сиреневый заяц','Шутница','Пиксель','Ритм','8 секунд удвоенного заряда дрифта']];
const fur=[0x5bda7e,0xffad5e,0xc18a60,0xff9ac9,0xe95b28,0xe9f9ff,0x382d50,0x68cd52,0x18213c,0xab87ff];
const obstacles=['Буи','Каменные блоки','Плазменные ворота','Барабаны','Лёд и глыбы','Лавовые бомбы','Сферы','Маятники','Астероиды','Электробарьеры'];
let hazards=[],selector=null,ready=true;
function beast(id,h,p,c,a){
 let u=fur[id],milk=0xffefd2,ink=0x151730,pink=0xff668f,cream=id===8?0xffffff:milk;
 h('orb',c,0,.02,0,1.02,1.06,.98);
 h('orb',a,0,.23,0,1.19,.32,1.03);
 h('orb',u,0,.84,0,1.74,1.52,1.55);
 h('orb',cream,0,.63,.38,1.48,.96,.9);
 for(let s of [-1,1]){
 let eye=(y=1.02,x=.36,z=.64)=>{h('orb',0xfffdf9,s*x,y,z,.53,.61,.35);h('orb',ink,s*x,y,z+.14,.326,.44,.18);h('orb',0xffffff,s*x-.045,y+.09,z+.228,.106,.13,.044,true)};
 if(id===0||id===7){h('orb',u,s*.5,1.34,.32,.78,.75,.68);eye(1.35,.49,.55);h('orb',0x9af977,s*.64,.79,-.45,.21,.21,.16)}
 else{if(id===4||id===5)h('orb',id===4?ink:0x8db4c4,s*.36,1,.58,.72,.77,.44);eye(1.02,.36,id===4||id===5?.78:.665)}
 if([1,4,9].includes(id)){
 let long=id===9?1.6:id===1?1.15:.66;
 h(id===1?'spire':'orb',id===4?ink:u,s*.55,1.4+long*.25,-.15,.63,long,.53).rotation.z=-s*.28;
 h(id===1?'spire':'orb',id===4?milk:pink,s*.55,1.4+long*.25,.02,.41,long*.8,.27).rotation.z=-s*.28}
 if(id===2)h('orb',u,s*.45,1.45,.02,.35,.73,.3).rotation.z=-s*.35;
 if(id===3)for(let j=-1;j<=1;j++)h('orb',pink,s*.83,.95+j*.31,-.1,.82,.27,.29).rotation.z=s*j*.43;
 if(id===5)h('spire',0xa5dbec,s*.51,1.54,-.13,.45,.51,.49).rotation.z=-s*.53;
 if(id===6)for(let j=0;j<3;j++)h('orb',0xff9d21,s*(.48-j*.13),1.12-j*.1,-.55-j*.07,.24,.25,.19);
 if(id===8)h('orb',milk,s*.71,1.06,.12,.31,.38,.64);
 if(![0,7,8,5].includes(id))h('orb',0xfd958f,s*.55,.67,.657,.24,.11,.15);
 h('orb',u,s*.51,.09,.51,.29,.28,.39);
 // swept fairings
 p('block',c,s*.92,.73,0,.29,.48,1.28).rotation.z=s*.27;
 if(id===1||id===6||id===8)p('spire',a,s*.92,1.25,-.96,.34,id===8?1.17:.88,.71).rotation.x=-.5;
 if(id===3||id===9)p('rim',a,s*.98,1.17,-1.3,.71,.71,.38,true);
 if(id===2||id===7)p('tube',a,s*.78,.83,1.22,.54,.29,.54);
 if(id===5||id===4)p('block',a,s*1.01,1.17,-.42,.86,.13,1.36).rotation.z=s*.48;
 }
 if(id===5)h('spire',0xffad14,0,.72,.92,.37,.43,.37).rotation.x=PI;
 else if([1,2,4,9].includes(id)){
 h('orb',cream,0,.68,.81,.7,.43,id===2?.68:.38);
 h('orb',id===9?pink:ink,0,.75,id===2?1.13:1,.27,.18,.18)}
 else h('orb',ink,0,.61,.825,.32,.073,.053);
 if(id===0||id===6||id===8)for(let j=-1;j<2;j++)h('spire',id===8?ink:a,0,1.6-.12*Math.abs(j),-.22+j*.34,.33,id===8?.58:.4,.34).rotation.x=-.49;
 if(id===2)for(let j=0;j<4;j++)h('orb',0x824434,0,.58+j*.23,-.5,1.42,.25,.58);
 if(id===4)for(let j=0;j<6;j++)h('orb',j%2?ink:u,.54+j*.06,.37+j*.11,-.74,.46,.28,.47);
 if(id===9)h('orb',milk,0,.35,-.66,.58,.58,.55);
 h('block',a,0,.39,-.55,.57,.14,.34);
 p('block',a,0,.82,-1.62,.96,.13,.08,true)
}

function biome(pos,r,h,rock,grass,stripe){
 let off=(x,y,z)=>pos.clone().add(V(x,y,z));
 if(ti===3||ti===9){
 decor('rock',rock,pos,r,h,r);decor('rock',grass,off(0,h*.34,0),r*.78,h*.39,r*.78);
 let y=h*.5;decor('tube',0x5c3429,off(0,y+3,0),1.8,12,1.8);
 if(ti===3)for(let i=-1;i<2;i++)decor('rock',i?0xff85b7:0xffcade,off(i*3,y+9+cos(i)*3,0),9,7,9);
 else{for(let j=0;j<3;j++)decor('spire',j===1?0x16a692:0x087373,off(0,y+8+j*3,0),10-j*2,10,10)}
 }else if(ti===4||ti===5){
 decor('rock',rock,pos,r,h,r);for(let k=-1;k<=1;k++)decor('spire',k?grass:stripe,off(k*4,2,k*3),8,h*(k?.94:1.3),9,.3,k*.29);
 if(ti===5)decor('orb',0xffcd33,off(0,h*.7,0),2,2,2,0,0,0,true)
 }else if(ti===6){decor('orb',0xffddff,pos,r,11,r);let y=18+rnd()*40;
 decor('orb',rnd()<.5?stripe:grass,off(0,y,0),12,15,12);decor('tube',0x6c447d,off(0,y-9,0),4,4,4);
 decor('tube',0xfef9dd,off(0,y,0),12.1,1,12.1)}
 else if(ti===7){decor('orb',grass,pos,r,h*.64,r);decor('spire',stripe,off(0,h*.38,0),r*.9,h*.63,r*.9,PI/4);decor('tube',rock,off(0,h*.29,0),r*.75,1.2,r*.75)}
 else{let y=rnd()*70;decor('rock',rock,off(0,y,0),r*.58,r*.5,r*.5,rnd()*6,rnd()*6);
 if(rnd()<.17){decor('orb',grass,off(0,y+28,0),19,19,19);decor('rim',stripe,off(0,y+28,0),35,35,35,0,.1,1.2,true)}}
}
function features(){
 hazards=[];
 for(let i=0;i<8+ti;i++){
 let s=(i+1)*L/(9+ti);
 if(items.some(a=>Math.abs(s-a.s)<9))s+=16;
 let f=at(s),x=(i%2?-1:1)*(2.4+2.4*rnd()),moving=[2,5,6,7,8,9].includes(ti)&&i%2===0;
 let base=new T.Group();scenery.add(base);
 let color=[0xff4925,0xad5427,0xff2978,0xd62952,0x65ddff,0xff4d18,0xe445a1,0x734426,0x8365ab,0xffed22][ti];
 let shape=['spire','rock','block','tube','spire','rock','orb','orb','rock','block'][ti];
 let size=ti===9||ti===2?3.6:2.4;
 part(base,shape,color,0,1.19,0,size,2.55,2.1);
 part(base,'tube',0x301d39,0,.23,0,size*.99,.41,2.23);
 part(base,'tube',0xffec84,0,.5,0,size,.16,2.19,true);
 for(let j of [-1,1])part(base,'block',0xffffff,j*.21,1.3,-1.11,.17,1.32,.12,true).rotation.z=j*.78;
 combine(base);base.position.copy(spot(f,x));base.rotation.y=f.yaw;
 hazards.push({s,x,base,f,moving,size,offset:i});
 }
 if(ti===8||ti===2||ti===6)for(let n=0;n<5;n++)for(let j=0;j<3;j++){
 let f=at((n+.32)*L/5+j*6);
 decor('rim',j===1?0xffffff:theme[4],spot(f,0,.1),23,23,2.8,f.yaw,0,0,true)}
 if(ti===3||ti===7||ti===9)for(let n=0;n<7;n++){
 let f=at((n+.5)*L/7);
 for(let j of [-1,1])decor('tube',theme[5],spot(f,j*9.4,4.8),1.1,10,1.1);
 decor('block',theme[4],spot(f,0,9.1),23,1.25,2.1,f.yaw);decor('block',theme[5],spot(f,0,10.1),24,.81,2.6,f.yaw)}
 for(let i=0;i<45;i++){
 let a=i*2.4,b=28+rnd()*76;
 if(ti===8||ti===2)decor('gem',0xffffff,V(142*sin(a),b,142*cos(a)),1,1,1,0,0,0,true);
 else if(ti!==5)for(let j=-1;j<=1;j++)decor('orb',ti===9?0x7895ad:0xfff5f0,V(145*sin(a)+j*8,b+3*cos(j*2),145*cos(a)),20,9,11,0,0,0,true)
 }
 for(let i=0;i<80;i++){
 let f=at(i*L/80),v=at(i*L/80+14).v.dot(f.right);
 if(Math.abs(v)<.25)continue;let s=Math.sign(v);
 decor('block',0x162441,spot(f,-s*9.4,1.94),2.85,1.8,.22,f.yaw);
 for(let j of [-1,1])decor('block',0xf9fa65,spot(f,-s*9.4,1.94+.34*j,-.15),1.5,.31,.08,f.yaw,-s*j*.54,0,true)
 }
}
function ability(c){
 if(c.cd>0||c.finish)return;
 c.cd=11;c.active=[.5,3.8,6,8,.4,2.4,1,.9,2.5,8][c.id];
 switch(c.id){
 case 0:c.v=49;c.boost=1.2;break;
 case 1:c.boost=3.8;break;
 case 4:c.fuel=Math.min(100,c.fuel+55);break;
 case 5:c.vy=8;c.boost=1.3;break;
 case 6:for(let b of cars)if(b!==c&&Math.abs(b.s-c.s)<36&&!shield(b)){b.v*=.53;b.bump=5*Math.sign(b.x-c.x)}c.boost=1.1;break;
 case 7:c.vy=10;c.boost=1.9;break;
 case 8:c.boost=2.5;break;
 }
 if(!c.i){spark(c,12);beep(380,.28,1200);message(bio[c.id][3].toUpperCase())}
}
function shield(c){return c.active>0&&(c.id===8||c.id===2)}
function hazardsTick(){
 for(let h of hazards)if(h.moving){h.x=5.4*sin(t*(.66+ti*.064)+h.offset);h.base.position.copy(spot(h.f,h.x))}
}
function obstacleHit(c,old){
 for(let h of hazards){
 if(mod(h.s-old,L)>c.s-old||Math.abs(h.x-c.x)>h.size*.5+.84||c.y>1.15||shield(c)||c.active>0&&c.id===5)continue;
 c.v*=.53;c.bump=c.x>h.x?7:-7;c.boost=0;c.hit=.32;
 if(!c.i){spark(c,12);beep(172,.24,45);message('УДАР',.43)}
 }
}

const modes=['Быстрая гонка','На время','Кубок · 3 этапа'];
let ti=0,hi=0,mi=0,theme,L,curve,phase='home',before,clock=0,t=0,stage=0,points=[],cars=[],items=[],riders=[],fx=[],keys={},laps=2,flash=0,combo=0,raceSeed=1;
let snd=true,ac,motor,gain,vol=0;
function initAudio(){
 if(!snd)return;
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();motor=ac.createOscillator();gain=ac.createGain();motor.type='triangle';motor.connect(gain);gain.connect(ac.destination);gain.gain.value=0;motor.start()}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{}
}
function beep(f,len=.09,end=f){if(!ac||!snd)return;let o=ac.createOscillator(),g=ac.createGain(),now=ac.currentTime;o.connect(g);g.connect(ac.destination);o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,now+len);g.gain.value=.09;g.gain.exponentialRampToValueAtTime(.001,now+len);o.start();o.stop(now+len)}
const renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});document.body.appendChild(renderer.domElement);
let quality=1.4;
const camera=new T.PerspectiveCamera(58,1,.12,530);
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,quality,Math.sqrt(1800000/innerWidth/innerHeight)));renderer.setSize(innerWidth,innerHeight,false)}
onresize=resize;resize();
const scene=new T.Scene(),sun=new T.DirectionalLight(0xfff0ce,2.05),ambient=new T.HemisphereLight(0xfffeff,0xb4c6ff,1.95);sun.position.set(-60,100,35);scene.add(sun,ambient);
const geo={block:new T.BoxGeometry(),orb:new T.SphereGeometry(.5,14,10),rock:new T.DodecahedronGeometry(.5),tube:new T.CylinderGeometry(.5,.5,1,14),spire:new T.CylinderGeometry(.08,.5,1,7),rim:new T.TorusGeometry(.44,.06,8,24),gem:new T.OctahedronGeometry(.6),disk:new T.CircleGeometry(.5,24)};
let materials={},scenery=new T.Group(),trackGeos=[],batches={},dummy=new T.Object3D(),seed=123;
const rnd=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
function mat(c,b=false){let k=c+'-'+b;return materials[k]||(materials[k]=b?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.57,metalness:.13}))}
function part(parent,g,c,x,y,z,w,h,d,b=false){
 const m=new T.Mesh(geo[g],mat(c,b));parent.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m}
const shadowMat=new T.MeshBasicMaterial({color:0x08192f,opacity:.52,transparent:true,depthWrite:false});
const chassisMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.51,metalness:.17}),lightMat=new T.MeshBasicMaterial({vertexColors:true});
function combine(parent,skip=[]){
 for(let glow of [false,true]){
 let positions=[],normals=[],colors=[],indices=[];
 for(let m of parent.children.slice()){
 if(!m.isMesh||skip.includes(m)||!!m.material.isMeshBasicMaterial!==glow)continue;
 m.updateMatrix();let g=m.geometry.clone().applyMatrix4(m.matrix),base=positions.length/3;
 positions.push(...g.attributes.position.array);normals.push(...g.attributes.normal.array);
 let n=g.attributes.position.count;for(let i=0;i<n;i++)colors.push(...m.material.color.toArray());
 if(g.index)for(let v of g.index.array)indices.push(v+base);else for(let i=0;i<n;i++)indices.push(base+i);
 g.dispose();parent.remove(m)
 }
 if(!positions.length)continue;
 let joined=new T.BufferGeometry();for(let [k,d] of [['position',positions],['normal',normals],['color',colors]])joined.setAttribute(k,new T.Float32BufferAttribute(d,3));joined.setIndex(indices);parent.add(new T.Mesh(joined,glow?lightMat:chassisMat))
 }
}
function kart(id){
 const [,c,a]=drivers[id],black=0x101839,silver=0xc7e3ef,white=0xffffff;
 let root=new T.Group(),body=new T.Group(),head=new T.Group();root.add(body);body.add(head);head.position.set(0,1.32,-.32);
 const p=(...v)=>part(body,...v),h=(...v)=>part(head,...v);
 let shadow=new T.Mesh(geo.disk,shadowMat);shadow.rotation.x=-PI/2;shadow.scale.set(2.8,3.7,1);shadow.position.y=.045;root.add(shadow);
 p('block',black,0,.4,0,1.88,.36,2.85);p('orb',c,0,.73,.14,2.05,1.04,3.45);
 p('orb',black,0,1,-.23,1.52,.62,1.65);p('orb',a,0,1,.88,.46,.42,1.22);
 p('block',black,0,.49,1.59,1.99,.23,.29);p('block',a,0,.63,1.66,1.83,.07,.23,true);
 p('block',black,0,.63,-1.48,1.94,.47,.24);p('block',0xff3050,0,.69,-1.61,1.67,.14,.045,true);
 const wheels=[],jets=[];
 for(let s of [-1,1]){
  for(let k of [-1,1]){
   let wheel=new T.Group();wheel.position.set(s*1.02,.47,k*1.02);body.add(wheel);wheels.push(wheel);
   for(let [col,x,w,r] of [[0x141a2a,0,.47,.91],[a,.24,.04,.64],[black,.27,.04,.45],[silver,.3,.05,.19]])part(wheel,'tube',col,x*s,0,0,r,w,r).rotation.z=PI/2;
   part(wheel,'block',a,s*.3,0,0,.06,.53,.07)
  }
  p('orb',c,s*.86,.83,.01,.56,.53,1.36);
  p('orb',white,s*.61,.86,1.34,.55,.22,.34,true);
  p('block',black,s*.62,1.03,-1.28,.1,.84,.13).rotation.x=-.25;
  p('block',c,s*1.01,1.38,-1.36,.12,.35,.68);
  p('tube',black,s*.58,.43,-1.62,.39,.35,.39).rotation.x=PI/2;
  jets.push(p('orb',0x70ffff,s*.58,.43,-1.86,.28,.28,.42,true));
  h('orb',a,s*.58,.5,0,.28,.43,.44);
 }
 p('block',c,0,1.41,-1.35,[2.12,2.54,1.9,2.18,2.2,2.7,2.1,2.13,2.51,2.04][id],id===2?.34:.15,.49).rotation.x=.13;
 p('block',a,0,1.44,-1.6,2.04,.075,.045,true);
 beast(id,h,p,c,a);
 // bespoke nose, fenders and tail for each pilot
 const dark=0x18213c;
 for(let s of [-1,1]){
 switch(id){
 case 0:p('block',a,s*.49,1.134,.84,.13,.065,.95).rotation.x=.32;p('block',a,s*1.04,1.49,-1.4,.32,.12,.61);break;
 case 1:p('spire',c,s*.78,.83,1.14,.59,1.97,.49).rotation.x=PI/2;p('block',a,s*.98,1.68,-1.45,.75,.14,.48).rotation.z=.45*s;break;
 case 2:p('block',c,s*.62,.82,1.02,1.17,.72,1.32);p('block',dark,s*1.11,.56,1.83,.26,.5,.36);
 p('tube',0xf6fff9,s*.61,.99,1.71,.35,.17,.35,true).rotation.x=PI/2;p('block',dark,s*1.02,.89,-.93,.67,.36,1.21);break;
 case 3:p('orb',a,s*1.05,.99,.12,.45,.83,1.6);p('rim',a,s*.61,1.05,1.35,.51,.51,.51,true);break;
 case 4:p('tube',dark,s*.98,.79,-.82,.27,1.91,.27).rotation.z=.13*s;p('block',a,s*.52,1.21,.99,.61,.09,.69).rotation.x=.21;break;
 case 5:p('block',c,s*1.07,1.05,.38,1.06,.17,.59).rotation.z=s*.42;p('block',0xf6fff9,s*1.46,1.3,-.4,.17,.33,1.25);break;
 case 6:p('tube',dark,s*.89,1.19,-.4,.36,1.5,.36).rotation.x=-.39;p('tube',c,s*.89,1.89,-.69,.32,.08,.32,true).rotation.x=-.39;
 p('spire',a,s*.66,1.19,.89,.42,.79,.44).rotation.x=1.14;break;
 case 7:p('orb',c,s*.57,.89,1.32,1.21,.86,1.3);p('orb',a,s*.57,1.19,1.58,.42,.26,.43,true);p('orb',c,s*.97,1.27,-1.06,.64,.6,.87);break;
 case 8:p('orb',dark,s*.45,.85,.99,1.14,.62,2.26);p('orb',0xf6fff9,s*.58,.68,1.65,.76,.33,.82);
 p('spire',c,s*1.02,.84,.17,.35,1.16,.82).rotation.z=-1.28*s;break;
 case 9:p('block',a,s*.89,.77,1.47,.73,.52,.55);p('block',dark,s*.87,.77,1.77,.46,.26,.12);p('block',a,s*.99,1.62,-1.34,.18,.73,.33).rotation.z=-s*.16;break;
 }}

 if(id===2||id===4||id===6){p('block',dark,0,1.03,1.45,.83,.37,.64);for(let i=-2;i<3;i++)p('block',a,i*.146,1.03,1.79,.061,.21,.05,true)}
 if(id===0||id===1||id===9)p('block',c,0,1.05,.86,.24,.33,1.11).rotation.x=.18;
 combine(body,jets);combine(head);wheels.forEach(w=>combine(w));scene.add(root);return {root,body,head,wheels,jets,id}
}
riders=drivers.map((_,i)=>kart(i));
function decor(g,c,pos,w,h,d,ry=0,rz=0,rx=0,bright=false){
 const key=g+bright;let batch=batches[key]||(batches[key]={g,bright,list:[]});
 dummy.position.copy(pos);dummy.rotation.set(rx,ry,rz,'YXZ');dummy.scale.set(w,h,d);dummy.updateMatrix();batch.list.push([dummy.matrix.clone(),c])
}
function bake(){for(let {g,bright,list} of Object.values(batches)){
 let mesh=new T.InstancedMesh(geo[g],mat(0xffffff,bright),list.length);
 list.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))});scenery.add(mesh)
}batches={}}
let path=[],N=0;
function at(s){let z=mod(s,L)*N/L,i=Math.floor(z),a=path[i%N],b=path[(i+1)%N],p=a.p.clone().lerp(b.p,z-i),v=a.v.clone().lerp(b.v,z-i).normalize();return {p,v,right:V(-v.z,0,v.x).normalize(),yaw:Math.atan2(v.x,v.z),slope:-Math.asin(v.y)}}
function spot(f,x,y=0,z=0){let p=f.p.clone().addScaledVector(f.right,x).addScaledVector(f.v,z);p.y+=y;return p}
function strip(a,b,c,y=0,freq=0){
 let verts=[],colors=[],idx=[];for(let i=0;i<=N;i++){let f=at(i*L/N),k=new T.Color(freq&&Math.floor(i/freq)%2?0xffffff:c);
 for(let x of [a,b]){let v=spot(f,x,y);verts.push(v.x,v.y,v.z);colors.push(k.r,k.g,k.b)}
 let j=i*2;if(i)idx.push(j-2,j-1,j,j,j-1,j+1)}
 let g=new T.BufferGeometry();trackGeos.push(g);g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();
 let m=new T.Mesh(g,roadMat);scenery.add(m)
}
const roadMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
const skyMat=new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false});
function build(){
 seed=831+ti;scene.remove(scenery);scenery.traverse(x=>{if(x.isInstancedMesh)x.dispose()});trackGeos.forEach(g=>g.dispose());trackGeos=[];scenery=new T.Group();scene.add(scenery);items=[];
 theme=themes[ti];let [,sky,haze,sea,stripe,rock,grass,road,pts]=theme;
 scene.background=new T.Color(sky);
 const domeGeo=new T.SphereGeometry(400,32,16);
 trackGeos.push(domeGeo);const gradient=[],topColor=new T.Color(sky).multiplyScalar(.55),lowColor=new T.Color(haze);
 for(let k=0;k<domeGeo.attributes.position.count;k++){let f=clip(domeGeo.attributes.position.getY(k)/225,0,1);gradient.push(...lowColor.clone().lerp(topColor,Math.sqrt(f)).toArray())}
 domeGeo.setAttribute('color',new T.Float32BufferAttribute(gradient,3));
 const dome=new T.Mesh(domeGeo,skyMat);dome.name='dome';scenery.add(dome);scene.fog=new T.Fog(haze,47,255);
 curve=new T.CatmullRomCurve3(pts.map(([x,y,z])=>V(x,y,z)),true);curve.arcLengthDivisions=2200;L=curve.getLength();N=Math.ceil(L);path=Array.from({length:N},(_,i)=>({p:curve.getPointAt(i/N),v:curve.getTangentAt(i/N)}));
 decor('block',sea,V(0,-6,0),1200,2,1200);
 strip(-8,8,road);for(let s of [-1,1]){
 strip(s*8,s*9,stripe,.015,3);strip(s*7.55,s*7.73,0xe9edf9,.02);
 strip(s*3.7,s*3.79,ti===2?0x656397:0x596274,.022);
 }
 for(let j=0;j<320;j++)decor('block',haze,V(rnd()*520-260,-4.91,rnd()*520-260),1+rnd()*8,.08,.4);
 for(let i=0;i<N;i+=4){let f=at(i);decor('block',0x182446,spot(f,0,-.64),18.4,1.18,4.9,f.yaw,0,f.slope);
 for(let s of [-1,1]){
 decor('block',0x182446,spot(f,9.08*s,.36),.42,.91,4.6,f.yaw,0,f.slope);
 decor('block',i%24?stripe:0xffffff,spot(f,9.08*s,.88),.48,.13,4.6,f.yaw,0,f.slope,true)
 }
 if(i%32===0){decor('tube',rock,spot(f,0,-12),6,23,6);let side=rnd()<.5?-1:1;
 decor('block',0x202646,spot(f,side*9.5,2),.26,4.3,.26,f.yaw);
 decor('block',stripe,spot(f,side*9.5,4),.35,2,1.4,f.yaw,.12,0,true)}
 if(i%12===0)decor('block',0x95a2c0,spot(f,0,.027),.15,.04,3,f.yaw,0,f.slope);
 }
 for(let j=0;j<148;j++){let f=at(rnd()*L),pos=spot(f,(rnd()<.5?-1:1)*(20+rnd()*62));if(path.some((a,k)=>k%6===0&&Math.hypot(a.p.x-pos.x,a.p.z-pos.z)<22))continue;
 let r=6+Math.min(26,rnd()*24),h=7+rnd()*46;pos.y=-6;
 if(ti>2)biome(pos,r,h,rock,grass,stripe);else if(ti===0){decor('rock',rock,pos,r,h,r);decor('rock',grass,pos.clone().add(V(0,h*.32,0)),r*.87,h*.43,r*.87);
 let base=pos.clone().add(V(0,h*.5,0));decor('tube',0x68392e,base,1,10,1,0,.18);
 for(let a=0;a<6;a++)decor('orb',a%2?0x3fbe6f:0x9ee846,base.clone().add(V(sin(a)*2-1,5,cos(a)*2)),2.4,1,6,a,0,.25)}
 else if(ti===1){decor('spire',rock,pos,r,h*1.5,r);decor('tube',grass,pos,r*.72,h,r*.72);decor('tube',stripe,pos.clone().add(V(0,h*.46,0)),r*.74,1.6,r*.74)}
 else{decor('block',rock,pos,r*.6,h*1.7,r*.6);for(let n=0;n<4;n++)decor('block',n%2?grass:stripe,pos.clone().add(V(0,h*(.5+n*.08),0)),r*.61,.46,r*.61,0,0,0,true);decor('spire',grass,pos.clone().add(V(4,7,2)),4,h*1.5,4,.4,.3)}
 }
 let f=at(0);for(let s of [-1,1])decor('block',0x19243d,spot(f,s*8.65,4),.8,9,.8,f.yaw);
 decor('block',0x14223d,spot(f,0,7.7),18,1.95,1,f.yaw);
 for(let j=0;j<20;j++)for(let k=0;k<2;k++){
 let c=(j+k)%2?0xe6ffff:0x0c1732;
 decor('block',c,spot(f,j*.8-7.6,.035,k*.8),.81,.05,.81,f.yaw,0,f.slope);
 decor('block',c,spot(f,j*.8-7.6,7.35+k*.77),.81,.78,1.1,f.yaw)
 }
 for(let j=0;j<12;j++){let s=(j+.62)*L/12,f=at(s),x=5*sin(j*5.7);
 if(j%3===0){decor('block',0x04cabb,spot(f,x,.052),4.4,.06,6,f.yaw,0,f.slope,true);
 for(let a of [-1,1])for(let b of [-1,1])decor('block',0xffffff,spot(f,x+a*.85,.1,b*1.34),.6,.08,2.25,f.yaw-a*.92,0,f.slope,true);
 items.push({s,x,pad:true})}
 else for(let a of [-1,1]){let u=clip(x*.5+a*3.8,-6,6),gem=part(scenery,'gem',0xffed50,0,0,0,1.35,1.8,1.35,true);gem.position.copy(spot(f,u,1.4));part(gem,'rim',0xfffbb0,0,0,0,1.55,1.18,1.55,true);items.push({s,x:u,gem})}
 }
 features();bake();updateMenu()
}

const sheet=$('sheet'),grid=$('grid');
function route(k){
 let p=themes[k][8],x=p.map(a=>a[0]),y=p.map(a=>a[2]),x1=Math.min(...x),y1=Math.min(...y),w=Math.max(...x)-x1,h=Math.max(...y)-y1;
 let c=new T.CatmullRomCurve3(p.map(([x,y,z])=>V(x,y,z)),true);
 let line=c.getPoints(90).map(p=>[(x1+w-p.x)*95/w+13,(y1+h-p.z)*58/h+11].join(',')).join(' ');
 return '<svg viewBox="0 0 120 80"><polyline fill="none" stroke="'+hex(themes[k][4])+'" stroke-width="5" stroke-linejoin="round" points="'+line+'"/></svg>'
}
function hex(n){return '#'+n.toString(16).padStart(6,'0')}
function selectPilot(isPilot){
 selector=isPilot?'pilot':'track';sheet.hidden=false;grid.innerHTML='';$('choose').textContent=isPilot?'Выбор пилота':'Выбор трассы';
 for(let i=0;i<10;i++){
 let b=document.createElement('button');b.className='card'+(i===(isPilot?hi:ti)?' selected':'');let d=drivers[i],info=bio[i];
 b.style.setProperty('--color',hex(isPilot?d[1]:themes[i][4]));
 b.innerHTML=isPilot?'<img alt="" src="'+portraits[i]+'"><b>'+d[0]+'</b><small>'+info[0]+' · '+info[1]+'</small><em>'+info[2]+' / '+info[3]+'</em>':route(i)+'<b>'+themes[i][0]+'</b><small>'+levels(i)+'</small><em>'+obstacles[i]+'</em>';
 b.onclick=()=>{if(isPilot){hi=i;showHome()}else{ti=i;build()}closeSheet()};grid.appendChild(b)
 }
}
function levels(i){return i<3?'Лёгкая':i<7?'Средняя':'Сложная'}
function closeSheet(){selector=null;sheet.hidden=true}
$('close').onclick=closeSheet;
let portraits=[];
function photos(){
 const pc=new T.PerspectiveCamera(37,1.65,.2,20);pc.position.set(-3.16,3.1,5.1);pc.lookAt(0,1.71,0);
 const world=new T.Scene();world.add(sun.clone(),ambient.clone());renderer.setPixelRatio(1);renderer.setSize(264,160,false);
 let cv=document.createElement('canvas');cv.width=264;cv.height=160;
 for(let m of riders){world.add(m.root);world.background=new T.Color(drivers[m.id][1]).multiplyScalar(.34);
 renderer.render(world,pc);cv.getContext('2d').drawImage(renderer.domElement,0,0);portraits.push(cv.toDataURL('image/jpeg',.91));scene.add(m.root)}
 resize()
}

const fmt=n=>Math.floor(n/60)+':'+(n%60).toFixed(2).padStart(5,'0');
function best(save=0){let k='volt2-'+ti+'-'+mi;try{let r=+localStorage.getItem(k);if(save&&(!r||save<r)){localStorage.setItem(k,save);return true}return r}catch{return 0}}
function updateMenu(){
 $('desc').innerHTML='<b>'+bio[hi][0]+' '+drivers[hi][0]+' · '+bio[hi][2]+'</b><br>'+bio[hi][3]+': '+bio[hi][4];
 $('desc').style.borderColor=hex(drivers[hi][1]);
 for(let [id,name,v] of [['track','ТРАССА',theme[0]],['hero','ПИЛОТ',drivers[hi][0]],['mode','РЕЖИМ',modes[mi]]])$(id).innerHTML='<span>'+name+'</span><b>'+v+'</b>';
 $('record').textContent=best()?'РЕКОРД   '+fmt(best()):'02 КРУГА    /    '+Math.round(L)+' М    /    '+(mi===1?'СОЛО':'6 ПИЛОТОВ');
}
function showHome(){trails.forEach(m=>m.visible=false);phase='home';clearKeys();$('panel').hidden=$('hud').hidden=true;$('home').hidden=false;updateMenu();riders.forEach((m,i)=>{m.root.visible=i===hi;m.body.position.set(0,0,0);m.body.rotation.set(0,0,0);m.jets.forEach(j=>j.scale.z=.4)});fx.forEach(x=>x.mesh.visible=false)}
$('sound').onclick=()=>{snd=!snd;initAudio();beep(800);$('sound').textContent='ЗВУК '+(snd?'ВКЛ':'ВЫКЛ')};
$('track').onclick=()=>selectPilot(false);
$('hero').onclick=()=>selectPilot(true);
$('mode').onclick=()=>{mi=(mi+1)%3;updateMenu()};
$('start').onclick=()=>{stage=0;points=drivers.map(()=>0);initAudio();start()};
function start(){
 trails.forEach(m=>m.visible=false);traceS=-18;phase='count';clock=-3;t=0;combo=0;clearKeys();flash=0;$('msg').textContent='3';$('home').hidden=$('panel').hidden=true;$('hud').hidden=false;
 $('tip').textContent='← → руль · Shift дрифт · Пробел турбо · E умение';
 riders.forEach(m=>m.root.visible=false);
 cars=Array.from({length:mi===1?1:6},(_,i)=>{
 let id=(hi+i)%10,m=riders[id];m.root.visible=true;return {m,id,i,v:0,x:mi===1?0:(i%2?-2.5:2.5),s:mi===1?-5:-5-(2-(i>>1))*5,angle:0,steer:0,slide:0,boost:0,fuel:30,bump:0,hit:0,vy:0,y:0,active:0,cd:0,finish:0,stun:0,last:-1,vel:0}});
 items.forEach(a=>{a.until=0;if(a.gem)a.gem.visible=true});beep(430);
}
function clearKeys(){keys={};document.querySelectorAll('[data-key]').forEach(b=>b.classList.remove('held'))}
function pause(){
 if(phase==='paused'){phase=before;$('panel').hidden=false;initAudio();return}
 if(!['count','go'].includes(phase))return;
 before=phase;phase='paused';clearKeys();panel('Пауза','Повороты — ← → или A/D<br>Дрифт — Shift · Турбо — пробел<br>Умение — E · Тормоз — ↓ · Пауза — P','ПРОДОЛЖИТЬ',pause)
}
function panel(title,stats,label,act){
 $('panel').hidden=false;document.querySelector('h2').textContent=title;$('stats').innerHTML=stats;$('next').textContent=label;$('next').onclick=act
}
$('pause').onclick=pause;$('quit').onclick=showHome;
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(phase==='count'||phase==='go')pause();if(ac)ac.suspend().catch(()=>{})}});
onblur=()=>{clearKeys();if(phase==='count'||phase==='go')pause()};
const keymap={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowDown:'b',KeyS:'b',ShiftLeft:'d',ShiftRight:'d',Space:'a',KeyX:'a',KeyE:'e',KeyF:'e'};
onkeydown=e=>{if(e.code in keymap&&phase!=='home'){e.preventDefault();keys[keymap[e.code]]=1}if(!e.repeat){if(['Escape','KeyP'].includes(e.code))pause();if(selector&&e.code==='Escape')closeSheet();if(!selector&&e.code==='Enter'&&phase==='home'&&document.activeElement.tagName!=='BUTTON')$('start').click()}};
onkeyup=e=>keys[keymap[e.code]]=0;
for(let b of document.querySelectorAll('[data-key]')){
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('held');keys[b.dataset.key]=1};
 b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>{keys[b.dataset.key]=0;b.classList.remove('held')};
}
oncontextmenu=e=>e.preventDefault();
function message(text,d=.7){$('msg').textContent=text;flash=d}
for(let i=0;i<24;i++){let mesh=part(scene,'gem',i%2?0xffe35a:0x78ffff,0,0,0,.13,.13,.13,true);mesh.visible=false;fx.push({mesh,life:0,vel:V()})}
function spark(c,n){let f=at(c.s);for(let j=0;j<n;j++){let p=fx.find(x=>x.life<=0);if(!p)return;p.mesh.position.copy(spot(f,c.x+Math.random()*1.6-.8,.46+c.y,-1));p.mesh.visible=true;p.life=.4;p.vel.set(Math.random()*6-3,2+Math.random()*6,Math.random()*6-3)}}
function finish(){
 phase='result';clearKeys();let p=cars[0],rec=best(p.finish),order=cars.slice().sort(sortRace);let place=order.indexOf(p)+1;
 let line='Время '+fmt(p.finish)+(rec?' · РЕКОРД!':'');
 if(mi===2){order.forEach((c,i)=>points[c.id]+=[10,7,5,3,2,1][i]);let table=cars.map(({id:i})=>[drivers[i][0],points[i],i]).sort((a,b)=>b[1]-a[1]);line+='<br>Кубок · '+(stage+1)+'/3<br>'+table.map(([name,pts,i])=>i===hi?'<span>'+name+' '+pts+'</span>':name+' '+pts).join(' · ');if(stage===2)place=1+table.filter(a=>a[1]>points[hi]).length}
 let more=mi===2&&stage<2;panel(mi===1?'Финиш!':(mi===2&&stage===2?'Кубок · ':'')+place+' место',line,more?'СЛЕДУЮЩАЯ ТРАССА':'ЕЩЁ РАЗ',()=>{if(more){stage++;ti=(ti+1)%10;build();start()}else $('start').click()});beep(520,.6,1300)
}
function sortRace(a,b){return a.finish?(b.finish?a.finish-b.finish:-1):b.finish?1:b.s-a.s}
function update(c,dt){
 if(c.finish)return;
 let f=at(c.s),ahead=at(c.s+8),turn=clip(ahead.v.dot(f.right)/8,-.065,.065),i=c.i;
 let steer=(keys.r||0)-(keys.l||0),drift=keys.d&&steer&&c.v>11&&!c.y,brake=keys.b;
 let top=34*drivers[c.id][3],action=keys.a;
 c.cd=Math.max(0,c.cd-dt);c.active-=dt;
 if(!i&&keys.e){ability(c);keys.e=0}
 if(i&&t>4+i&&c.cd<=0)ability(c);
 if(i){
  let lane=3.6*sin(c.s*.021+i*2.4)+.7*sin(i*71);
  for(let h of hazards)if(mod(h.s-c.s,L)<22&&Math.abs(h.x-lane)<2.8)lane=h.x>=0?-4:4;
  steer=clip((lane-c.x)*.26-c.angle*2.9+turn*c.v*.56,-1,1);drift=false;action=c.fuel>43&&Math.abs(turn)<.014;
  top=(29.9+i*.62+ti*.17+1.6*sin(i+c.s*.031))*(1-4.2*Math.abs(turn));brake=c.v>top+5;
 }
 c.hit-=dt;c.boost-=dt;c.stun-=dt;
 if(action&&c.fuel>=25&&c.boost<=0){c.fuel-=25;c.boost=1.45;if(!i){message('ТУРБО');beep(150,.34,850)}}
 let turbo=c.boost>0;
 c.steer=mix(c.steer,steer,dt*9);
 let accel=brake?-20:9.6*drivers[c.id][4]*(1-.55*(c.v/top)**2)+(turbo?10:0);
 c.v=clip(c.v+accel*dt,0,52);
 let limit=top+(turbo?14:0);if(c.v>limit)c.v=Math.max(limit,c.v-11*dt);
 let steerForce=c.steer*(drift?1.18:.87)*Math.min(1,c.v*.15);
 let assist=i?.07:.20;
 c.angle=clip(c.angle+(steerForce-turn*c.v*(1-assist)-c.angle*(drift?1.22:2.4)-c.x*(i?0:.016))*dt,-.7,.7);
 c.slide=mix(c.slide,drift?c.steer*.39:0,dt*6);
 let target=c.v*sin(c.angle);
 c.vel=mix(c.vel,target,dt*(c.y>0?1:drift?3.2:ti===4?4.2:8));
 c.x+=(c.vel+c.bump)*dt;c.bump*=Math.exp(-dt*6);
 if(Math.abs(c.x)>7.72){let s=Math.sign(c.x);c.x=s*7.7;c.angle=-s*.14;c.vel=-s*3;c.bump=-s*2;
 if(c.hit<=0){c.v*=.73;c.hit=.6;if(!i){spark(c,10);beep(96,.15,40)}}}
 if(drift){c.fuel=Math.min(100,c.fuel+dt*(c.id===9&&c.active>0?36:18));if(!i&&Math.random()<.5)spark(c,1)}
 let old=c.s;c.s+=dt*c.v*cos(c.angle)/clip(1-c.x*turn,.72,1.28);
 c.y+=dt*c.vy;c.vy-=dt*21;if(c.y<0){if(c.vy< -4&&!i)spark(c,6);c.y=c.vy=0}
 obstacleHit(c,old);if(c.id===5&&c.active>0){c.y=Math.max(c.y,1.55);c.vy=0}
 for(let a of items){let d=mod(a.s-old,L);if(d<=c.s-old&&Math.abs(c.x-a.x)<(a.pad?2.75:(c.id===3&&c.active>0?20:1.83))){
 if(a.pad){c.boost=Math.max(1,c.boost);c.vy=6;if(!i){beep(300,.2,750);message('ПРЫЖОК')}}
 else if(a.until<=t){c.fuel=Math.min(100,c.fuel+17);a.until=t+2.7;if(!i){spark(c,8);beep(1050,.13,1900);message('+17 ⚡',.35)}}
 }}
 if(old<L&&c.s>=L&&!i){message('ФИНАЛЬНЫЙ КРУГ',1.35);beep(740)}
 if(c.s>=L*laps)c.finish=t;
}
function sim(dt){
 if(phase==='count'){let a=Math.ceil(-clock);clock+=dt;if(clock>=0){phase='go';message('СТАРТ!');beep(900,.25);return}
 if(a!==Math.ceil(-clock)){beep(440);$('msg').textContent=Math.ceil(-clock)}return}
 if(phase!=='go')return;
 t+=dt;hazardsTick();if(flash>0&&(flash-=dt)<=0)$('msg').textContent='';if(t>6&&t<6.02)$('tip').textContent='';
 cars.forEach(c=>update(c,dt));
 for(let a of cars)for(let b of cars)if(a.i<b.i&&!a.finish&&!b.finish&&Math.abs(a.y-b.y)<1.2&&Math.abs(a.s-b.s)<2.95&&Math.abs(a.x-b.x)<2.33){
 let dir=a.x>b.x?1:-1;a.bump=dir*5;b.bump=-dir*5;let overlap=2.33-Math.abs(a.x-b.x);a.x+=dir*overlap*.47;b.x-=dir*overlap*.47;
 let rear=a.s<b.s?a:b,front=rear===a?b:a,d=Math.max(0,rear.v-front.v);rear.v-=d*.54;front.v+=d*.42;
 if(!a.i&&a.stun<=0){a.stun=.45;beep(105,.12,56);spark(a,5)}
 }
 if(cars[0].finish)finish()
}
function map(){
 let ctx=$('map').getContext('2d');ctx.clearRect(0,0,240,200);let u=theme[8].map(p=>p[0]),v=theme[8].map(p=>p[2]),xmin=Math.min(...u),xmax=Math.max(...u),zmin=Math.min(...v),zmax=Math.max(...v),scale=Math.min(200/(xmax-xmin),158/(zmax-zmin));
 let xy=p=>[120-(p.x-(xmin+xmax)/2)*scale,100-(p.z-(zmin+zmax)/2)*scale];
 ctx.beginPath();path.forEach((a,i)=>{if(i%7===0)ctx.lineTo(...xy(a.p))});ctx.closePath();ctx.lineWidth=12;ctx.strokeStyle='#051a39aa';ctx.stroke();ctx.lineWidth=5;ctx.strokeStyle='#e6ffff';ctx.stroke();
 for(let c of cars.slice().reverse()){ctx.beginPath();ctx.arc(...xy(at(c.s).p),c.i?5:9,0,TAU);ctx.fillStyle=c.i?'#ff6367':'#eaff3e';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#0d1b39';ctx.stroke()}
}
function showHUD(){
 let p=cars[0];$('power').textContent=p.cd>0?'E · '+Math.ceil(p.cd):'E · '+bio[p.id][3];$('power').style.opacity=p.cd>0?.6:1;$('position').textContent=mi===1?'SOLO':(1+cars.filter(c=>sortRace(c,p)<0).length)+' / 6';$('lap').textContent='КРУГ '+(p.s<L?1:2)+'/2';$('timer').textContent=fmt(t);$('energy').firstElementChild.style.width=p.fuel+'%';$('speed').textContent=Math.round(p.v*3.6)+' км/ч';map()
}
const trails=[],shadowTrail=new T.MeshBasicMaterial({color:0x0b1529,depthWrite:false,transparent:true,opacity:.53});
for(let j=0;j<72;j++){let m=new T.Mesh(geo.block,shadowTrail);m.visible=false;scene.add(m);trails.push(m)}
let trace=0,traceS=-5;
function tireTrace(p){
 if(Math.abs(p.slide)<.12||p.y>.15||p.s-traceS<.6)return;
 let f=at(p.s-1.12);
 for(let s of [-1,1]){
 let m=trails[trace++%trails.length];m.visible=true;
 m.position.copy(spot(f,p.x+s*.97,.08));m.rotation.set(f.slope,f.yaw-p.angle,0,'YXZ');m.scale.set(.3,.016,1.35)}
 traceS=p.s;
}
function draw(dt,now){
 let home=phase==='home',portrait=camera.aspect<1;
 if(home){
 let f=at(-23),m=riders[hi],a=now*.36;
 m.root.position.copy(spot(f,0,.04));m.root.rotation.set(f.slope,f.yaw,0,'YXZ');m.head.rotation.z=0;m.head.rotation.y=.19*sin(a*2)-.25;m.body.position.y=.034*sin(now*2);
 camera.position.copy(spot(f,-5.1+sin(a)*.68,3.35,5.5));camera.fov=portrait?65:47;camera.lookAt(spot(f,portrait?0:1.73,portrait?-.68:1.06,portrait?0:1.52));
 }else{
 let p=cars[0];
 for(let c of cars){let f=at(c.s),m=c.m;m.root.visible=!c.finish||!c.i;m.root.position.copy(spot(f,c.x,.02));m.root.rotation.set(f.slope,f.yaw,0,'YXZ');
 m.jets.forEach(j=>j.material=mat(c.active>0?0xffe532:0x70ffff,true));m.body.rotation.set(-c.vy*.026,-c.angle-c.slide,c.steer*.1,'YXZ');m.body.position.y=c.y+.024*sin(c.s*1.2);m.head.rotation.y=-c.steer*.33;m.head.rotation.z=c.steer*.14;
 for(let w of m.wheels){w.rotation.x=c.s/.47;if(w.position.z>0)w.rotation.y=-c.steer*.33}
 for(let j of m.jets)j.scale.z=c.boost>0?3+sin(now*45)*.55:.34;
 }
 tireTrace(p);let f=at(p.s),rear=at(p.s-(portrait?10:8.7)),front=at(p.s+(portrait?9:12));
 camera.position.copy(spot(rear,p.x*.87,portrait?5.6:5.38));camera.position.y+=p.y*.5;
 camera.lookAt(spot(front,p.x*.79,.74+p.y*.29));camera.fov=mix(camera.fov,(portrait?73:59)+p.v*.15+(p.boost>0?7:0),clip(dt*6,0,1));
 if(phase==='count')camera.fov=portrait?73:59;
 if(now-lastHud>.07){showHUD();lastHud=now}
 }
 for(let a of items)if(a.gem){a.gem.visible=home||a.until<=t;a.gem.rotation.y=now*2;a.gem.rotation.z=.17*sin(now*3)}
 for(let p of fx)if(p.life>0){p.life-=dt;p.mesh.position.addScaledVector(p.vel,dt);p.vel.y-=dt*18;if(p.life<=0)p.mesh.visible=false}
 if(gain){gain.gain.setTargetAtTime(snd&&phase==='go'?.042:0,ac.currentTime,.03);motor.frequency.value=42+(cars[0]?.v||0)*2.8+sin(now*42)*2}
 scenery.getObjectByName('dome').position.copy(camera.position);camera.updateProjectionMatrix();renderer.render(scene,camera)
}
let last=performance.now(),acc=0,lastHud=0,slow=0;
function loop(ms){
 let dt=Math.min(.1,(ms-last)/1000);last=ms;acc+=dt;
 while(acc>=1/90){sim(1/90);acc-=1/90}
 if(dt>.042&&phase==='go'){if(++slow>45&&quality>.8){quality-=.22;slow=0;resize()}}else slow=Math.max(0,slow-.3);
 draw(dt,ms/1000);requestAnimationFrame(loop)
}
photos();build();showHome();requestAnimationFrame(loop);

