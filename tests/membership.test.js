/* Run with Node.js. Simulates the original event/navigation dispatcher and rendered HTML.
   This is not a browser layout or camera scan test. */
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');
const source = fs.readFileSync(path.join(__dirname, '..', 'script.js'), 'utf8');
const elements = {};
class Element {
  constructor(){this.innerHTML='';this.style={};this.events={};this.classList={toggle(){},contains(){return false}};this.scrollTop=0}
  addEventListener(name,fn){this.events[name]=fn;}
}
const document = { getElementById(id){return elements[id] ||= new Element()},addEventListener(){},title:'' };
const context = {document,structuredClone,console,setTimeout,clearTimeout,AbortController};
vm.createContext(context);
// Don't mount the Home carousel in the mocked DOM (covered by carousel.test.js).
vm.runInContext(source.replace(/render\(\);\s*$/, '')+'\nthis.test={S,action,render,memberSerial,QR,source:personalInformation};',context);
const {S,action,render,memberSerial,QR}=context.test;
const screen=()=>elements.screen.innerHTML;
const click = dataAction => {
  const el={dataset:{action:dataAction},classList:{contains(){return false}}};
  elements.device.events.click({target:{closest(){return el}}});
};
const expectedOrder=['profile-qr-card','go:qr','vip-card','<h3>Membership</h3>','go:personal','go:policy','<h3>Settings</h3>','go:preferences','go:account','go:password','go:help','data-action="logout"'];
click('tab:profile');
assert.equal(S.page,'profile');
let last=-1;
for(const key of expectedOrder){const index=screen().indexOf(key);assert(index>last,'Profile order: '+key);last=index;}
assert.equal((screen().match(/aria-label="Digital membership card"/g)||[]).length,1);
assert(screen().includes('MEMBER CARD')&&screen().includes('10<span>%</span>')&&screen().includes('OFF'));
assert(screen().includes('0125'));
assert(screen().includes('assets/logo.webp'));
assert(!screen().includes('flip-card'));
assert(screen().includes('data-action="go:password"'));
assert.equal((screen().match(/data-action="go:qr"/g)||[]).length,1);
assert.equal((screen().match(/data-action="go:personal"/g)||[]).length,1);
assert.equal((screen().match(/class="settings-list"/g)||[]).length,2);
assert(!screen().includes('membership-features')&&!screen().includes('membership-feature'));
assert(screen().includes('profile-qr-tile')&&screen().includes('profile-qr-avatar')&&screen().includes('profile-qr-contact'));
click('go:personal'); assert.equal(S.page,'personal');
for(const label of ['Full Name','Phone Number','Birthday','Member Serial Number','May Thazin','09 000 000 000','Not provided','0125','Illustrative profile picture'])assert(screen().includes(label),label);
assert.equal(elements.bottomNav.style.display,'none');
assert(elements.appHeader.innerHTML.includes('data-action="back"'));
click('back');assert.equal(S.page,'profile');
click('go:qr');assert.equal(S.page,'qr');
for(const label of ['assets/logo.webp','May Thazin','0125','DEMO QR CODE','Show this QR Code to our staff to verify your membership.','cannot verify a membership','No personal information is encoded.','data-action="back"'])assert(screen().includes(label),label);
assert(!QR.includes('May Thazin')&&!QR.includes('0125')&&!QR.includes('09 000 000')&&!QR.includes('@example'));
click('back');assert.equal(S.page,'profile');
click('go:policy');assert.equal(S.page,'policy');
for(const label of ['Membership Terms &amp; Conditions','Membership Discount Rules','Member Responsibilities','Membership Usage Guidelines','dine-in only','Takeaway and delivery','waiter first','cannot be combined','31.12.2024','require confirmation'])assert(screen().includes(label),label);
assert(!screen().includes('qr-code')&&!screen().includes('vip-card'));
click('back');assert.equal(S.page,'profile');
click('go:preferences');assert.equal(S.page,'preferences');
click('toggle-pref:community');assert.equal(S.preferences.community,true);
click('back');click('go:account');assert(screen().includes('go:password'));
click('go:password');assert.equal(S.page,'password');click('back');click('back');assert.equal(S.page,'profile');
click('go:password');assert.equal(S.page,'password');click('back');assert.equal(S.page,'profile');
click('go:help');assert(screen().includes('tab:branches'));click('back');
assert.equal(memberSerial(),'0125');
// New demo registrants do not receive a VIP status or duplicate serial.
S.member={name:'New & <member>',email:'a@example.test',phone:'09 123 456',vip:false,id:'MWK-DEMO-NEW',serial:'',birthday:'',points:0,total:0};
render();assert(screen().includes('VIP STATUS PENDING'));assert(screen().includes('Not assigned'));
assert(!screen().includes('10<span>%</span>'));assert(!screen().includes('0125'));assert(screen().includes('New &amp; &lt;member&gt;'));
click('go:qr');assert(screen().includes('Not assigned'));assert(screen().includes('DEMO QR CODE'));
console.log('PASS: profile order, single card, serial consistency, escaped member data, personal/QR/policy navigation + back, demo QR, physical-card rules/expiry, preferences, account/password, help and pending new member.');
