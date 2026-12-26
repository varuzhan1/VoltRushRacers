process.chdir(__dirname);
require('fs').mkdirSync('dist',{recursive:true});
const T=require('./www/three.min.js'),fs=require('fs'),vm=require('vm'),assert=require('assert');
let els={};function el(id){return els[id]??={style:{},firstElementChild:{style:{}},classList:{remove(){}},addEventListener(){}}}
let ctx={THREE:T,console,assert,document:{getElementById:el,querySelector:el,querySelectorAll:()=>[],addEventListener(){},body:{appendChild(){}}},performance,innerWidth:1024,innerHeight:576,devicePixelRatio:1,onresize:0,onblur:0,onkeydown:0,onkeyup:0,oncontextmenu:0};
T.WebGLRenderer=class{setSize(){} setPixelRatio(){}};
let source=fs.readFileSync('web/league.js','utf8').split('photos();build();showHome();')[0];
vm.runInNewContext(source+`
for(ti=0;ti<10;ti++){
 hi=ti;mi=0;build();let results=[];
 let min=1e4;
 for(let i=0;i<N;i+=4)for(let j=i+38;j<N&&j-i<N-38;j+=4)min=Math.min(min,path[i].p.distanceTo(path[j].p));
 for(let play of [0,1]){
 start();
 for(let j=0;j<150*90&&phase!=='result';j++){
 let c=cars[0],f=at(c.s),v=at(c.s+9).v.dot(f.right)/9;
 if(play){
 let target=0;for(let h of hazards)if(mod(h.s-c.s,L)<25&&Math.abs(h.x)<3.5)target=h.x>=0?-4:4;
 let steer=(target-c.x)*.28-c.angle*2+v*c.v*.81;
 keys={r:steer>.05,l:steer<-.05,e:c.cd<=0&&t>3,a:c.fuel>=25&&Math.abs(v)<.012,d:Math.abs(v)>.014};}
 sim(1/90);assert(Number.isFinite(c.s)&&Math.abs(c.x)<10&&Number.isFinite(c.v));
 }
 assert.equal(phase,'result');results.push([t.toFixed(1),cars.slice().sort(sortRace).findIndex(c=>!c.i)+1])
 }
 console.log(theme[0],Math.round(L),Math.round(min),results)
}
mi=2;ti=9;stage=0;points=drivers.map(()=>0);build();start();
for(let j=0;j<3;j++){for(let h=0;h<18000&&phase!=='result';h++)sim(1/90);assert.equal(phase,'result');if(j<2)$('next').onclick()}
assert.equal(stage,2);console.log('cup ok');mi=1;start();assert.equal(cars.length,1);pause();assert.equal(phase,'paused');pause();assert.equal(phase,'count');console.log('solo ok');
`,ctx)


