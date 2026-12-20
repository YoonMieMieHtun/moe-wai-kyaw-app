const fs=require("fs"), vm=require("vm"), assert=require("assert");
const src=fs.readFileSync(require("path").join(__dirname,"..","script.js"),"utf8");
const part=src.slice(src.indexOf("/* Home carousel controller."),src.indexOf("function go(p,"));
const constants=src.slice(src.indexOf("const BANNER_AUTOPLAY_MS"),src.indexOf("function heroPanel"));
let now=0,nextTimer=1,timers=new Map;
function setTimeoutMock(fn,delay){let id=nextTimer++;timers.set(id,{fn,ms:now+delay});return id;}
function clearTimeoutMock(id){timers.delete(id);}
function tick(ms){let end=now+ms;while(true){let due=[...timers].filter(([,t])=>t.ms<=end).sort((a,b)=>a[1].ms-b[1].ms)[0];if(!due)break;let [id,t]=due;now=t.ms;timers.delete(id);t.fn();}now=end;}
class Target {
 constructor(){this.listeners=new Map;this.dataset={};this.attrs={};this.style={};this.isConnected=true;this.items=[];this.inert=false;this.classes=new Set;this.classList={add:(x)=>this.classes.add(x),remove:x=>this.classes.delete(x),toggle:(x,v)=>v?this.classes.add(x):this.classes.delete(x)};}
 addEventListener(type,fn,opts={}){let items=this.listeners.get(type)||[];items.push({fn,signal:opts.signal});this.listeners.set(type,items)}
 emit(type,e={}){for(const l of this.listeners.get(type)||[])if(!l.signal?.aborted)l.fn({target:this,...e})}
 querySelectorAll(s){return s===".carousel-panel"?this.panels:s===".carousel-dots button"?this.dots:[]}
 contains(t){return t===this || this.items.includes(t)}
 setAttribute(k,v){this.attrs[k]=v}
 matches(s){return false}
 focus(){}
 get offsetWidth(){return 350}
}
const doc=new Target;doc.hidden=false;const win=new Target;win.matchMedia=()=>({matches:false});
const S={page:"home",banner:0},banners=[{},{},{}];let elements={};
function makeMounted(){let area=new Target,track=new Target,viewport=new Target;let panels=[[2,true],[0,false],[1,false],[2,false],[0,true]].map(([n,clone])=>{let p=new Target;p.dataset={bannerIndex:String(n),carouselClone:String(clone)};return p;});let dots=[new Target,new Target,new Target];area.panels=panels;area.dots=dots;area.items=[viewport,...panels,...dots];viewport.items=[...panels];elements={heroArea:area,heroTrack:track,heroSlide:viewport};return {area,track,viewport,panels,dots}}
const c={S,banners,$:s=>elements[s],window:win,document:doc,AbortController,setTimeout:setTimeoutMock,clearTimeout:clearTimeoutMock,console};
vm.createContext(c);vm.runInContext(constants+part+"\nthis.api={mountBannerCarousel,destroyBannerCarousel,changeBanner,pauseBanner,BANNER_AUTOPLAY_MS};",c);
const f=c.api;assert.equal(f.BANNER_AUTOPLAY_MS,5000);
let {area,track,viewport,panels,dots}=makeMounted();
f.mountBannerCarousel();assert.equal(S.banner,0);assert.equal(track.style.transform,"translate3d(-100%,0,0)");
tick(4999);assert.equal(S.banner,0);tick(1);assert.equal(S.banner,1);assert.equal(track.style.transform,"translate3d(-200%,0,0)");
tick(5000);assert.equal(S.banner,2);tick(5000);assert.equal(S.banner,0);assert.equal(track.style.transform,"translate3d(-400%,0,0)");tick(400);assert.equal(track.style.transform,"translate3d(-100%,0,0)");assert.equal(dots[0].attrs["aria-pressed"],"true");
f.changeBanner(2);assert.equal(S.banner,2);assert.equal(track.style.transform,"translate3d(-0%,0,0)");tick(400);assert.equal(track.style.transform,"translate3d(-300%,0,0)");
f.changeBanner(1);tick(400);assert.equal(S.banner,1);
viewport.emit("pointerenter",{pointerType:"mouse"});tick(10000);assert.equal(S.banner,1);viewport.emit("pointerleave",{pointerType:"mouse"});tick(4999);assert.equal(S.banner,1);tick(1);assert.equal(S.banner,2);tick(400);
area.emit("pointerdown",{target:viewport,isPrimary:true,button:0,pointerId:1,clientX:250,clientY:100});tick(6000);assert.equal(S.banner,2);
win.emit("pointerup",{pointerId:1,clientX:150,clientY:104});assert.equal(S.banner,0);tick(400);assert.equal(track.style.transform,"translate3d(-100%,0,0)");
let suppressed=false;area.emit("click",{detail:1,preventDefault(){suppressed=true},stopImmediatePropagation(){}});assert(suppressed);
area.emit("pointerdown",{target:viewport,isPrimary:true,button:0,pointerId:2,clientX:200,clientY:100});win.emit("pointerup",{pointerId:2,clientX:200,clientY:180});assert.equal(S.banner,0);
doc.hidden=true;doc.emit("visibilitychange");tick(10000);assert.equal(S.banner,0);doc.hidden=false;doc.emit("visibilitychange");tick(5000);assert.equal(S.banner,1);
f.destroyBannerCarousel();S.page="points";tick(25000);assert.equal(S.banner,1);assert.equal(timers.size,0);
S.page="home";({area,track,viewport,panels,dots}=makeMounted());f.mountBannerCarousel();tick(5000);assert.equal(S.banner,2);assert.equal(timers.size,2);f.destroyBannerCarousel();assert.equal(timers.size,0);
console.log("PASS: exact 5000ms timing, sequential looping, edge snap, reverse wrap, manual jumps, hover/pointer pause-resume, swipe, vertical scroll, CTA click suppression, hidden page pause, cleanup and remount.");
