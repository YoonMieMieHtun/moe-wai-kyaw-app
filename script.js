
const LOGO="assets/logo.webp"; const ASSETS={
  "hero": "assets/photos/hero.jpg",
  "coffee": "assets/photos/coffee.jpg",
  "tea": "assets/photos/tea.jpg",
  "noodle": "assets/photos/noodle.jpg",
  "noodle2": "assets/photos/noodle2.jpg",
  "rice": "assets/photos/rice.jpg",
  "pastry": "assets/photos/pastry.jpg",
  "branch": "assets/photos/branch.jpg",
  "cafe2": "assets/photos/cafe2.jpg",
  "woman": "assets/photos/woman.jpg",
  "man": "assets/photos/man.jpg"
}; const SOURCES={"hero": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085", "coffee": "https://images.unsplash.com/photo-1509042239860-f550ce710b93", "tea": "https://images.unsplash.com/photo-1767840272154-4eb32b348cdd", "noodle": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624", "noodle2": "https://images.unsplash.com/photo-1552611052-33e04de081de", "rice": "https://images.unsplash.com/photo-1512058564366-18510be2db19", "pastry": "https://images.unsplash.com/photo-1505418949117-f2176f78c47a", "branch": "https://images.unsplash.com/photo-1645044492737-d8e04f242af0", "cafe2": "https://images.unsplash.com/photo-1521017432531-fbd92d768814", "woman": "https://images.unsplash.com/photo-1742402372285-da4752ec3533", "man": "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c"};const QR="<svg class=\"qr-code\" viewBox=\"0 0 33 33\" role=\"img\" aria-label=\"Demo QR code, not a live membership credential\" shape-rendering=\"crispEdges\"><rect width=\"33\" height=\"33\" fill=\"#F3E9D9\"/><path d=\"M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM26 4h1v1h-1zM27 4h1v1h-1zM28 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM17 5h1v1h-1zM18 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM13 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM28 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM13 7h1v1h-1zM16 7h1v1h-1zM22 7h1v1h-1zM24 7h1v1h-1zM25 7h1v1h-1zM26 7h1v1h-1zM28 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM25 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM20 9h1v1h-1zM22 9h1v1h-1zM28 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM23 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM27 10h1v1h-1zM28 10h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM17 11h1v1h-1zM19 11h1v1h-1zM20 11h1v1h-1zM4 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM12 12h1v1h-1zM13 12h1v1h-1zM17 12h1v1h-1zM21 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM28 12h1v1h-1zM4 13h1v1h-1zM5 13h1v1h-1zM7 13h1v1h-1zM11 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM18 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM24 13h1v1h-1zM26 13h1v1h-1zM27 13h1v1h-1zM28 13h1v1h-1zM4 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM20 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM5 15h1v1h-1zM6 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM18 15h1v1h-1zM22 15h1v1h-1zM24 15h1v1h-1zM25 15h1v1h-1zM28 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM10 16h1v1h-1zM13 16h1v1h-1zM14 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM19 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM28 16h1v1h-1zM4 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM8 17h1v1h-1zM11 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM13 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM21 18h1v1h-1zM22 18h1v1h-1zM23 18h1v1h-1zM26 18h1v1h-1zM28 18h1v1h-1zM9 19h1v1h-1zM12 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM17 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM24 19h1v1h-1zM28 19h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM13 20h1v1h-1zM16 20h1v1h-1zM17 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM22 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM12 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM20 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM4 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM8 22h1v1h-1zM9 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM22 22h1v1h-1zM24 22h1v1h-1zM27 22h1v1h-1zM28 22h1v1h-1zM4 23h1v1h-1zM10 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM27 23h1v1h-1zM4 24h1v1h-1zM6 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM15 24h1v1h-1zM17 24h1v1h-1zM18 24h1v1h-1zM19 24h1v1h-1zM20 24h1v1h-1zM21 24h1v1h-1zM22 24h1v1h-1zM23 24h1v1h-1zM24 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM4 25h1v1h-1zM6 25h1v1h-1zM7 25h1v1h-1zM8 25h1v1h-1zM10 25h1v1h-1zM16 25h1v1h-1zM20 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM28 25h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM13 26h1v1h-1zM15 26h1v1h-1zM16 26h1v1h-1zM17 26h1v1h-1zM18 26h1v1h-1zM21 26h1v1h-1zM24 26h1v1h-1zM27 26h1v1h-1zM4 27h1v1h-1zM10 27h1v1h-1zM15 27h1v1h-1zM17 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM21 27h1v1h-1zM24 27h1v1h-1zM26 27h1v1h-1zM27 27h1v1h-1zM28 27h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM12 28h1v1h-1zM13 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM17 28h1v1h-1zM23 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM28 28h1v1h-1z\" fill=\"#211816\"/></svg>";
const icons={
crown:'<path d="m2 8 5 4 5-8 5 8 5-4-3 12H5L2 8zm4 9h12"/>',
home:'<path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',star:'<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9M10 21h4"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',back:'<path d="m12 19-7-7 7-7M5 12h14"/>',chevron:'<path d="m9 18 6-6-6-6"/>',cup:'<path d="M4 7h13v8a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V7zm13 1h2a3 3 0 0 1 0 6h-2M3 22h16M8 2v2m5-2v2"/>',food:'<path d="M5 3v8m3-8v8M2 3v8a3 3 0 0 0 6 0M5 14v8M17 3c-3 3-3 7 0 10h3V3zm3 10v9"/>',pastry:'<path d="M3 13c0-5 4-9 9-9s9 4 9 9l-4-2-1 7-4-3-4 3-1-7zM5 10l3 2m11-2-3 2"/>',tea:'<path d="M6 8h12l-2 13H8zM9 4h6M12 4v4m4-5-2 5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',heart:'<path d="M20.8 8.5c0 4.9-8.8 10.5-8.8 10.5S3.2 13.4 3.2 8.5a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z"/>',comment:'<path d="M20 11.5a8 8 0 0 1-8 8H4l2.1-3.4A8 8 0 1 1 20 11.5Z"/>',plus:'<path d="M12 5v14M5 12h14"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="2"/><path d="m3 17 5-5 3 3 4-5 6 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',phone:'<path d="M7 3 4 4a3 3 0 0 0-1 3c2 8 6 12 14 14a3 3 0 0 0 3-1l1-3-5-2-2 2c-4-2-5-3-7-7l2-2z"/>',direction:'<path d="m3 11 18-8-8 18-3-7-7-3z"/>',qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v3m0 4h-4m-3-1v1"/>',card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-14 5h4"/>',shield:'<path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6zM8 12l3 3 5-6"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 1-1 2-1 3m0 3v.2"/>',logout:'<path d="M10 3H5v18h5m3-4 5-5-5-5m-3 5h10"/>',check:'<path d="m5 12 4 4L19 6"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',wifi:'<path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0m-3 3v.2"/>',battery:'<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 10v4M5 10h12v4H5z"/>',signal:'<path d="M3 20v-4m5 4v-8m5 8V8m5 12V4"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',minus:'<path d="M5 12h14"/>',adjust:'<path d="M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-8 0v6"/>',book:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>'};
function I(name,cls=''){return '<svg class="icon '+cls+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(icons[name]||icons.info)+'</svg>'}
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));const $=id=>document.getElementById(id);const pic=(key,alt,cls='')=>'<img class="'+cls+'" src="'+ASSETS[key]+'" alt="'+E(alt)+'">';const logo=(cls='logo-sm')=>'<div class="logo-window '+cls+'"><img src="'+LOGO+'" alt="Moe Wai Kyaw Café logo"></div>';const fmt=n=>Number(n).toLocaleString('en-US');const btn=(label,action,cls='')=>'<button class="btn '+cls+'" data-action="'+action+'">'+label+'</button>';const chevron=I('chevron','sm');const text=(label,action)=>'<button class="text-btn" data-action="'+action+'">'+label+I('chevron','sm')+'</button>';
const tabs=[['home','Home','home'],['points','My Point','star'],['feed','Newsfeed','news'],['branches','Branches','pin'],['profile','Profile','user']];const authPages=['splash','welcome','login','signup','forgot'];const labels={home:'Home',points:'My Point',feed:'Newsfeed',branches:'Branches',profile:'Profile',catalog:'Menu Catalog',product:'Menu Details',notifications:'Notifications',splash:'Splash',welcome:'Welcome',login:'Login',signup:'Sign Up',forgot:'Forgot Password',post:'Create Post',comments:'Comments',personal:'Personal Information',card:'Membership Card',qr:'Card QR',policy:'Rules & Policy',preferences:'Notification Settings',account:'Account Settings',password:'Change Password',help:'Help & Support'};
const menu=[
{id:'latte',name:'Signature Latte',cat:'Coffee',price:4500,img:'coffee',desc:'Smooth espresso with silky steamed milk, finished with a classic latte art.'},
{id:'tea',name:'Iced Milk Tea',cat:'Tea & Drinks',price:3500,img:'tea',desc:'A creamy, chilled milk tea with a rich tea aroma.',tag:'New'},
{id:'noodle',name:'House Noodle Bowl',cat:'Main Dishes',price:6500,img:'noodle',desc:'Comforting noodles with vegetables, egg and a savory house broth.',tag:"Today’s special"},
{id:'rice',name:'House Fried Rice',cat:'Main Dishes',price:6000,img:'rice',desc:'Fragrant wok-fried rice with vegetables and fresh garnishes.'},
{id:'croissant',name:'Butter Croissant',cat:'Bakery',price:2800,img:'pastry',desc:'A golden, flaky pastry with soft buttery layers.'},
{id:'noodle2',name:'Spiced Noodles',cat:'Main Dishes',price:7000,img:'noodle2',desc:'A hearty noodle bowl with colorful vegetables and aromatic seasonings.'}
];
const cats=[['Coffee','cup'],['Tea & Drinks','tea'],['Main Dishes','food'],['Bakery','pastry']];
const banners=[{img:'hero',tag:'Café moments',title:'Good coffee, better company.',desc:'Discover our signature drinks and café favorites.',action:'catalog:All',cta:'Explore the menu'},{img:'tea',tag:'New on the menu',title:'Meet our iced milk tea.',desc:'A refreshing new favorite to enjoy at the café.',action:'product:tea',cta:'View new drink'},{img:'noodle',tag:"Today’s special",title:'A bowl of comfort.',desc:'Enjoy our house noodle bowl in store.',action:'product:noodle',cta:'View special'}];
const branchData=[{id:'central',name:'Mandalay Central',img:'branch',address:'No. 00, 78th Street, between 26th & 27th Streets, Chan Aye Thar Zan Township, Mandalay, Myanmar',phone:'09 000 000 001',open:'7:00 AM',close:'9:00 PM'},{id:'east',name:'Mandalay East',img:'cafe2',address:'No. 00, 62nd Street, between 29th & 30th Streets, Chan Aye Thar Zan Township, Mandalay, Myanmar',phone:'09 000 000 002',open:'7:30 AM',close:'9:00 PM'}];
const tx=[{date:'19 Dec 2026',desc:'Café visit · Mandalay Central',type:'Earned',amount:150},{date:'17 Dec 2026',desc:'Admin point correction',type:'Admin adjusted',amount:-50},{date:'14 Dec 2026',desc:'Café visit · Mandalay East',type:'Earned',amount:300},{date:'10 Dec 2026',desc:'Member account adjustment',type:'Admin adjusted',amount:-150},{date:'1 Dec 2026',desc:'Previous earned balance',type:'Earned',amount:2200}];
const initPosts=[{id:1,name:'Moe Wai Kyaw Café',official:true,time:'19 Dec 2026 · 8:30 AM',text:'A fresh favorite has arrived! Our iced milk tea is now on the menu. Come and enjoy your next café moment with us.',image:'tea',likes:24,liked:false,comments:[{name:'Thiri Aung',text:'Looking forward to trying this!',time:'Today',img:'woman'}]},{id:2,name:'Ko Aung',img:'man',time:'18 Dec 2026 · 4:20 PM',text:'A little coffee break with friends. Always a lovely way to end the day.',image:'hero',likes:12,liked:false,comments:[{name:'May Thazin',text:'Looks like a great afternoon!',time:'Yesterday',img:'woman'}]},{id:3,name:'May Thazin',img:'woman',time:'17 Dec 2026 · 11:10 AM',text:'The café is my favorite place to catch up with friends. Great atmosphere and friendly service!',likes:8,liked:false,comments:[]}];
const notifs=[{id:1,title:'New menu: Iced Milk Tea',desc:'Discover our latest refreshing drink.',time:'Today, 8:30 AM',icon:'tea',target:'product:tea',read:false},{id:2,title:'+150 points earned',desc:'Your member points were updated after your café visit.',time:'Today, 8:00 AM',icon:'star',target:'points',read:false},{id:3,title:'Restaurant announcement',desc:'Enjoy your December café moments with us.',time:'17 Dec, 10:00 AM',icon:'bell',target:'feed',read:true}];
let S={page:'home',tab:'home',history:[],loggedIn:true,member:{name:'May Thazin',email:'may.thazin@example.com',phone:'09 000 000 000',id:'MWK-000125',serial:'0125',birthday:'',vip:true,points:2450,total:2650},banner:0,category:'All',query:'',pointFilter:'All',feedFilter:'All',productId:'latte',posts:structuredClone(initPosts),notifications:structuredClone(notifs),preferences:{announcements:true,points:true,community:false},draftImage:null,postText:'',toastTimer:null}; 
const sourceLabels={hero:'Coffee with friends',coffee:'Coffee cups',tea:'Iced milk tea',noodle:'Noodle bowl',noodle2:'Spiced noodles',rice:'Fried rice',pastry:'Pastries',branch:'Café exterior',cafe2:'Café interior',woman:'Illustrative member portrait',man:'Illustrative member portrait'};
$('statusIcons').innerHTML=I('signal')+I('wifi')+I('battery');
$('sources').innerHTML='<p>Unsplash stock photography is used for the design prototype, not as verified brand product or branch photos.</p><ul class="source-list">'+Object.keys(SOURCES).map(k=>'<li><a href="'+SOURCES[k]+'" target="_blank" rel="noopener">'+E(sourceLabels[k]||k)+'</a></li>').join('')+'</ul><p>All branch details, points, posts and member profiles are fictional demonstrations. No live sign-in, account update, messaging, phone or routing service is connected.</p>';
function ownerAvatar(p){return p.official?'<div class="avatar official">'+logo('')+'</div>':pic(p.img||'woman','Illustrative member photo','avatar')}
function mainHeader(){const auth=authPages.includes(S.page);$('appHeader').style.display=auth?'none':'flex';$('appHeader').classList.toggle('home-header',S.page==='home');$('bottomNav').style.display=tabs.some(t=>t[0]===S.page)?'grid':'none';if(auth)return;const count=S.notifications.filter(n=>!n.read).length;let head='';if(S.page==='home')head='<div class="row">'+logo()+'<div class="brand-title">Moe Wai Kyaw<span>Café & Restaurant</span></div></div><button class="icon-btn" aria-label="Notifications, '+count+' unread" data-action="go:notifications">'+I('bell','lg')+(count?'<span class="unread">'+count+'</span>':'')+'</button>';else if(tabs.some(t=>t[0]===S.page))head='<div class="head-title">'+labels[S.page]+'</div>'+(S.page==='feed'?'<button class="icon-btn" aria-label="Create post" data-action="go:post">'+I('plus','lg')+'</button>':'');else head='<button class="icon-btn" aria-label="Back" data-action="back">'+I('back','lg')+'</button><div class="head-title grow" style="font-size:18px;line-height:26px">'+E(labels[S.page]||'')+'</div>'; $('appHeader').innerHTML=head; $('bottomNav').innerHTML=tabs.map(([id,l,ic])=>'<button data-action="tab:'+id+'" class="'+(S.page===id?'active':'')+'" aria-current="'+(S.page===id?'page':'false')+'">'+I(ic)+E(l)+'</button>').join('')}
function previewNav(){const groups=[['Main screens',tabs.concat([['catalog','Menu Catalog','book'],['notifications','Notifications','bell']])],['Authentication',[['splash','Splash','cup'],['welcome','Welcome','home'],['login','Login','lock'],['signup','Sign Up','user'],['forgot','Forgot Password','mail']]]];$('previewNav').innerHTML=groups.map(([g,items])=>'<div class="group-label">'+g+'</div>'+items.map(([p,l,ic])=>'<button data-action="preview:'+p+'" class="'+(S.page===p?'active':'')+'">'+I(ic)+E(l)+'</button>').join('')).join('');$('screenCaption').textContent=(labels[S.page]||S.page)+' · 390 × 844 px'}
function section(title,action,body,actionLabel='View all'){return '<section class="section"><div class="headrow"><h2>'+title+'</h2>'+(action?text(actionLabel,action):'')+'</div>'+body+'</section>'}
function foodCard(m){return '<button class="food-card" data-action="product:'+m.id+'">'+pic(m.img,m.name)+'<div class="food-info">'+(m.tag?'<span class="badge '+(m.tag==='New'?'red-outline':'gold-fill')+'">'+E(m.tag)+'</span>':'')+'<span class="name">'+E(m.name)+'</span><span class="price">'+fmt(m.price)+' MMK</span></div></button>'}
// Change this one value to 3000 for a 3-second autoplay interval.
const BANNER_AUTOPLAY_MS = 5000;
const BANNER_SLIDE_MS = 320;
const BANNER_SWIPE_THRESHOLD = 45;

function heroPanel(b, index, clone=false) {
  const active = !clone && index === S.banner;
  return '<div class="hero carousel-panel" data-banner-index="'+index+'" data-carousel-clone="'+clone+'" role="group" aria-roledescription="slide" aria-label="Promotion '+(index+1)+' of '+banners.length+'" aria-hidden="'+(!active)+'"'+(active?'':' inert')+'>'+
    pic(b.img,b.title,'hero-media')+'<div class="hero-copy"><span class="caption gold strong">'+E(b.tag)+'</span><h2>'+E(b.title)+'</h2><p>'+E(b.desc)+'</p><button class="hero-link" data-action="'+b.action+'">'+E(b.cta)+I('arrow')+'</button></div></div>';
}
function heroView() {
  const last = banners.length-1;
  // Edge clones make the last-to-first movement a single forward slide.
  return '<div class="banner-carousel" role="region" aria-roledescription="carousel" aria-label="Café promotions">'+
    '<div class="carousel-viewport" id="heroSlide"><div class="carousel-track carousel-no-transition" id="heroTrack" style="transform:translate3d(-'+((S.banner+1)*100)+'%,0,0)">'+
    heroPanel(banners[last],last,true)+banners.map((b,i)=>heroPanel(b,i)).join('')+heroPanel(banners[0],0,true)+'</div></div>'+
    '<div class="carousel-dots" aria-label="Promotions">'+banners.map((_,i)=>'<button aria-label="Promotion '+(i+1)+'" class="'+(S.banner===i?'active':'')+'" aria-pressed="'+(S.banner===i)+'" data-action="slide:'+i+'"></button>').join('')+'</div></div>';
}
function home(){let m=S.member;return '<div class="pane"><div class="home-greeting"><div class="row between"><div><span class="small">Welcome back</span><h2>'+E(m.name.split(' ')[0])+' '+E(m.name.split(' ').slice(1).join(' '))+'</h2></div><span class="badge gold-fill">'+I('star','sm')+' '+(m.vip?'VIP member':'Member')+'</span></div></div><div style="margin-top:-12px" id="heroArea">'+heroView()+'</div><button class="point-mini" data-action="tab:points"><div class="round-icon">'+I('star','lg')+'</div><div class="grow"><div class="caption gold">Available points</div><div class="points">'+fmt(m.points)+' <span class="small">pts</span></div></div>'+I('chevron')+'</button>'+section('Menu categories','catalog:All','<div class="category-grid">'+cats.map(([c,ic])=>'<button class="category-btn" data-action="catalog:'+c+'"><div class="category-icon">'+I(ic,'lg')+'</div>'+E(c)+'</button>').join('')+'</div>','Full menu')+section("What’s new",'catalog:All','<div class="food-grid">'+[menu[1],menu[2]].map(foodCard).join('')+'</div>','Menu')+section("Today’s special",'product:noodle','<button class="small-post" data-action="product:noodle">'+pic('noodle','House noodle bowl')+'<div class="grow"><h3 style="font-size:16px;line-height:24px">House Noodle Bowl</h3><p class="small">Warm, comforting and freshly prepared.</p><div class="red strong small">6,500 MMK</div></div>'+chevron+'</button>','View')+section('Restaurant announcements','tab:feed','<button class="notice gold-notice" data-action="tab:feed" style="text-align:left;width:100%">'+I('bell','lg')+'<div class="grow"><b>December café moments</b><p class="small">Join us in store for our seasonal menu and fresh favorites.</p><span class="caption">19 Dec 2026</span></div>'+chevron+'</button>','Newsfeed')+section('Explore our menu','catalog:All','<div class="food-grid">'+[menu[0],menu[4]].map(foodCard).join('')+'</div>')+section('From the community','tab:feed','<button class="small-post" data-action="tab:feed">'+pic('hero','Friends enjoying coffee')+'<div class="grow"><b>Ko Aung</b><p class="small">A little coffee break with friends.</p><span class="caption">18 Dec · 12 likes</span></div>'+chevron+'</button>')+section('Visit our café','tab:branches','<button class="small-post" data-action="tab:branches">'+pic('branch','Illustrative café exterior')+'<div class="grow"><b>Mandalay Central</b><p class="small">7:00 AM – 9:00 PM</p><span class="caption">Sample branch</span></div>'+chevron+'</button>','All branches')+'</div>'}
function catalogView(){return '<div class="pane" style="padding-top:16px"><div class="stack12"><div class="search-wrap">'+I('search')+'<input class="search-input" id="menuSearch" aria-label="Search menu" type="search" placeholder="Search food or drinks" value="'+E(S.query)+'"></div><div class="filters" id="menuFilters">'+['All',...cats.map(c=>c[0])].map(c=>'<button class="pill '+(S.category===c?'active':'')+'" aria-pressed="'+(S.category===c)+'" data-action="category:'+c+'">'+E(c)+'</button>').join('')+'</div></div><div id="catalogItems"></div><p class="caption">Sample menu · Browse products in store. No online orders.</p></div>'}
function catalogItems(){let items=menu.filter(m=>(S.category==='All'||m.cat===S.category)&&(m.name+' '+m.cat).toLowerCase().includes(S.query.toLowerCase()));$('catalogItems').innerHTML=items.length?'<div class="headrow"><b>'+items.length+' items</b></div><div class="food-grid">'+items.map(foodCard).join('')+'</div>':'<div class="empty">'+I('search','lg')+'<h3>No menu items found</h3><p class="small">Try another search or category.</p></div>'}
function productView(){let m=menu.find(x=>x.id===S.productId)||menu[0];return '<div class="pane" style="padding-top:16px">'+pic(m.img,m.name,'detail-photo')+'<div class="stack12"><div class="row wrap"><span class="badge">'+E(m.cat)+'</span>'+(m.tag?'<span class="badge gold-fill">'+E(m.tag)+'</span>':'')+'</div><h1>'+E(m.name)+'</h1><h2 class="red">'+fmt(m.price)+' MMK</h2><p>'+E(m.desc)+'</p><div class="notice gold-notice">'+I('info')+'<p class="small">Available for dining in at the café. Sample product and price.</p></div>'+btn('Back to menu','catalog:'+m.cat,'secondary full')+'</div></div>'}
function points(){let f=S.pointFilter;let filtered=(S.member.points?tx:[]).filter(t=>f==='All'||t.type===f);return '<div class="pane" style="padding-top:16px"><div class="point-hero dark"><div class="point-summary-primary"><div class="small gold strong">Available points</div><div class="point-value">'+fmt(S.member.points)+' <span class="small">pts</span></div></div><div class="point-summary-aside"><span class="badge gold-fill">'+I('star','sm')+' '+(S.member.vip?'VIP member':'Member')+'</span><div class="caption gold">Total earned points</div><div class="point-total">'+fmt(S.member.total)+' pts</div></div></div>'+section('Transaction history',null,'<div class="filters">'+['All','Earned','Admin adjusted'].map(x=>'<button class="pill '+(f===x?'active':'')+'" aria-pressed="'+(f===x)+'" data-action="point-filter:'+x+'">'+E(x)+'</button>').join('')+'</div><div class="transaction-list">'+(filtered.length?filtered.map(t=>'<div class="transaction"><div class="round-icon light">'+I(t.type==='Earned'?'star':'adjust')+'</div><div class="grow"><b class="small">'+E(t.desc)+'</b><div class="caption">'+E(t.date)+'</div><span class="caption">'+E(t.type)+'</span></div><div class="tx-value '+(t.amount<0?'red':'')+'">'+(t.amount>0?'+':'−')+fmt(Math.abs(t.amount))+'<div class="caption">pts</div></div></div>').join(''):'<div class="empty">No transactions.</div>')+'</div>')+'</div>'}
function postCard(p){return '<article class="post" aria-label="Post by '+E(p.name)+'"><div class="post-body"><div class="row">'+ownerAvatar(p)+'<div class="grow"><b class="small">'+E(p.name)+'</b>'+(p.official?'<div class="official-label">Official announcement</div>':'')+'<div class="caption">'+E(p.time)+'</div></div></div><p class="small" style="white-space:pre-wrap;overflow-wrap:anywhere">'+E(p.text)+'</p></div>'+(p.image?(p.custom?'<img class="post-photo" src="'+E(p.image)+'" alt="Member-uploaded image">':pic(p.image,'Café community post image','post-photo')):'')+'<div class="post-actions"><button aria-label="Like post" aria-pressed="'+p.liked+'" data-action="like:'+p.id+'" class="'+(p.liked?'liked':'')+'">'+I('heart')+p.likes+' likes</button><button data-action="comments:'+p.id+'">'+I('comment')+p.comments.length+' comments</button></div></article>'}
function feed(){let data=S.posts.filter(p=>S.feedFilter==='All'||(S.feedFilter==='Official'&&p.official)||(S.feedFilter==='Members'&&!p.official));return '<div class="pane" style="padding-top:16px"><div class="composer">'+pic('woman','Illustrative member avatar','avatar')+'<button class="compose-btn" data-action="go:post">Share a café moment...</button><button class="icon-btn" aria-label="Create image post" data-action="post-image">'+I('image')+'</button></div><div class="filters">'+['All','Official','Members'].map(x=>'<button class="pill '+(S.feedFilter===x?'active':'')+'" aria-pressed="'+(S.feedFilter===x)+'" data-action="feed-filter:'+x+'">'+x+'</button>').join('')+'</div><div class="stack12">'+(data.length?data.map(postCard).join(''):'<div class="empty">No posts yet.</div>')+'</div></div>'}
function mapPreview(){return '<div class="map-preview" role="img" aria-label="Illustrative map location, not a geographic map"><div class="map-grid"></div><div class="map-pin">'+I('pin','lg')+'</div><span class="map-label">Sample map</span></div>'}
function branchCard(b){
  return '<article class="card flat branch-card"><div class="branch-content">'
    + '<div class="branch-top">'+pic(b.img,'Illustrative café branch photo','branch-img')
    + '<div class="branch-heading"><h3>'+E(b.name)+'</h3><span class="badge">Sample</span>'
    + '<div class="branch-hours">'+I('clock')+'<span aria-label="Opening '+E(b.open)+', closing '+E(b.close)+'"><b>Hours</b> · '+E(b.open)+' – '+E(b.close)+'</span></div></div></div>'
    + '<div class="branch-meta">'+I('pin')+'<span>'+E(b.address)+'</span></div>'
    + '<div class="branch-meta">'+I('phone')+'<span>'+E(b.phone)+'</span></div>'
    + '<div class="branch-actions">'+mapPreview()+btn(I('direction')+' Directions','directions:'+b.id,'compact')+'</div>'
    + '</div></article>';
}
function branches(){return '<div class="pane" style="padding-top:16px"><div class="stack8"><h2>Find your café</h2><p class="small">Explore our locations, contact details and opening hours.</p><p class="caption">Illustrative branch records · Confirm actual locations before launch.</p></div><div class="stack12">'+branchData.map(branchCard).join('')+'</div></div>'}
/* Part 03 — the original physical FRONT inspires a single-sided digital card.
 * No card flip, personal information, verification or rules inside this card. */
function memberSerial(){return S.member.serial || 'Not assigned'}
function membership(){
  const vip=S.member.vip;
  return '<section class="vip-card'+(vip?'':' vip-card-pending')+'" aria-label="Digital membership card">'
    + '<div class="vip-card-brand">'+logo('vip-logo')+'<div><b>Moe Wai Kyaw</b><span>Café &amp; Restaurant</span></div></div>'
    + '<div class="vip-card-main"><div class="vip-title">'+(vip?'<span class="vip-emblem">'+I('crown','sm')+'</span><strong>VIP</strong><span>MEMBER CARD</span>':'<strong class="regular-member-title">Member</strong><span>VIP STATUS PENDING</span>')+'</div>'
    + (vip?'<div class="vip-discount" aria-label="10 percent off"><strong>10<span>%</span></strong><b>OFF</b></div>':'<p class="vip-pending-note">No VIP card issued</p>')
    + '</div><div class="vip-card-footer"><span>CARD NO.</span><strong>'+E(memberSerial())+'</strong></div>'
    + '</section>';
}
function settingRow(label,icon,action,extra=''){return '<button class="settings-row '+extra+'" data-action="'+action+'"><span class="lead">'+I(icon)+'</span><span class="grow">'+E(label)+'</span>'+chevron+'</button>'}

/* v1.5 — restore the approved Part 02 profile layout and QR entry tile.
 * Keep the Part 03 digital VIP card and all dedicated detail screens. */
function profileQrCard(){
  const m=S.member;
  return '<section class="profile-qr-card" aria-label="Membership identity and Card QR">'
    + '<div class="profile-qr-main">'+pic('woman','Illustrative profile picture','profile-qr-avatar')
    + '<div class="profile-qr-details"><h2>'+E(m.name)+'</h2>'
    + '<span class="badge gold-fill">'+I('star','sm')+' '+(m.vip?'VIP member':'Member')+'</span>'
    + '<div class="profile-qr-contact">'+I('mail')+'<span>'+E(m.email)+'</span></div>'
    + '<div class="profile-qr-contact">'+I('phone')+'<span>'+E(m.phone)+'</span></div>'
    + '<div class="profile-qr-id">'+E(m.id)+'</div></div>'
    + '<button class="profile-qr-tile" data-action="go:qr" aria-label="Open Card QR">'+I('qr','lg')+'<span>Card QR</span></button></div>'
    + '</section>';
}
function profile(){
  return '<div class="pane">'+profileQrCard()
    + '<div class="membership-block">'+membership()+'<p class="caption membership-note">'+(S.member.vip?'Card preview only · benefit validity to be confirmed.':'Demo account · no VIP benefit assigned.')+'</p></div>'
    + '<div class="section"><h3>Membership</h3><div class="settings-list">'+settingRow('Personal Information','user','go:personal')+settingRow('Rules & Policy','shield','go:policy')+'</div></div>'
    + '<div class="section"><h3>Settings</h3><div class="settings-list">'+settingRow('Notification Settings','bell','go:preferences')+settingRow('Account Settings','settings','go:account')+settingRow('Change Password','lock','go:password')+settingRow('Help & Support','help','go:help')+settingRow('Logout','logout','logout','logout')+'</div></div></div>';
}
function personalInformation(){
  const m=S.member;
  return '<section class="surface member-details"><div class="member-portrait">'
    + pic('woman','Illustrative profile picture','avatar xl')
    + '<h3>'+E(m.name)+'</h3><span class="badge gold-fill">'+(m.vip?'VIP Member':'Member')+'</span></div>'
    + '<dl>'+[['Full Name',m.name],['Phone Number',m.phone],['Birthday',m.birthday || 'Not provided'],['Member Serial Number',memberSerial()]].map(([k,v])=>'<div><dt>'+E(k)+'</dt><dd>'+E(v)+'</dd></div>').join('')+'</dl></section>';
}
function memberQr(){
  const m=S.member;
  return '<section class="surface membership-qr center">'
    + logo('membership-qr-logo')+'<div class="qr-brand"><h3>Moe Wai Kyaw</h3><p class="caption">Café &amp; Restaurant</p></div>'
    + '<div class="qr-member"><h2>'+E(m.name)+'</h2><p class="small">Member Serial Number · <strong>'+E(memberSerial())+'</strong></p></div>'
    + '<div class="qr-frame"><span class="badge red-outline">DEMO QR CODE</span>'+QR+'</div>'
    + '<p class="qr-instruction">Show this QR Code to our staff to verify your membership.</p>'
    + '<div class="notice gold-notice qr-notice">'+I('info')+'<p class="small">Prototype only. This QR contains a non-production demo token and cannot verify a membership. No personal information is encoded.</p></div>'
    + btn(I('back')+' Back','back','secondary full')+'</section>';
}
function membershipPolicy(){
  // Faithful English rendering of the supplied physical card's BACK.
  // The historical printed expiry is not a statement of current benefit validity.
  const rules=[
    ['Membership Terms &amp; Conditions','The VIP card can be used at the Moe Wai Kyaw branches listed on the physical card.'],
    ['Membership Discount Rules','Present the VIP card to receive a 10% discount for dine-in only. Takeaway and delivery orders are not eligible for the discount.'],
    ['Member Responsibilities','When settling your bill, tell the waiter first that you will be using your VIP card to receive the VIP discount.'],
    ['Membership Usage Guidelines','The VIP discount cannot be combined with other promotions.']
  ];
  return '<div class="policy-screen"><div class="policy-intro">'+I('shield','lg')+'<h2>VIP Membership</h2><p class="small">Rules from the supplied physical membership card (English translation).</p></div>'
    + '<section class="surface policy-items">'+rules.map(([title,body])=>'<article class="policy-item"><h3>'+title+'</h3><p>'+E(body)+'</p></article>').join('')+'</section>'
    + '<div class="notice gold-notice policy-expiry">'+I('info')+'<div><b>Printed expiry: 31.12.2024</b><p class="small">This is the expiry date printed on the reference card. Current membership validity and any updated expiry date require confirmation from Moe Wai Kyaw Café.</p></div></div></div>';
}
function notifications(){return '<div class="pane" style="padding-top:16px"><div class="row between"><span class="small strong">'+S.notifications.filter(n=>!n.read).length+' unread</span><button class="text-btn" data-action="read-all">Mark all read</button></div><div class="notifications-list">'+S.notifications.map(n=>'<button class="notification '+(!n.read?'is-unread':'')+'" data-action="notification:'+n.id+'"><div class="round-icon light">'+I(n.icon)+'</div><div class="grow"><b class="small">'+E(n.title)+'</b><p class="small">'+E(n.desc)+'</p><span class="caption">'+E(n.time)+'</span></div>'+(!n.read?'<span class="dot" aria-label="Unread"></span>':'')+'</button>').join('')+'</div></div>'}
function field(name,label,type='text',placeholder='',value='',required=true){const pass=type==='password';return '<div class="field"><label for="f-'+name+'">'+E(label)+'</label>'+(pass?'<div class="password-wrap">':'')+'<input id="f-'+name+'" name="'+name+'" type="'+type+'" '+(required?'required ':'')+'placeholder="'+E(placeholder)+'" value="'+E(value)+'" '+(type==='email'?'autocomplete="email"':type==='tel'?'autocomplete="tel"':pass?'minlength="8" autocomplete="'+((S.page==='login'||name==='current')?'current-password':'new-password')+'"':'')+'>'+(pass?'<button type="button" aria-label="Show password" data-action="toggle-password:f-'+name+'">'+I('eye')+'</button></div>':'')+'</div>'}
function authView(p){if(p==='splash')return '<div class="auth splash">'+logo('logo-large')+'<div class="stack8 center"><h2 class="editorial" style="font-size:32px">Moe Wai Kyaw</h2><p class="small">Café & Restaurant · EST. 2000</p></div>'+btn('Continue '+I('arrow'),'go:welcome','full')+'</div>';if(p==='welcome')return '<div class="auth welcome">'+logo('logo-large')+pic('cafe2','Warm café interior','welcome-photo')+'<div class="auth-intro"><h1 class="editorial">Your café.<br>Your community.</h1><p>Discover the menu, enjoy member points and connect with people who love a great café moment.</p></div><div class="stack12">'+btn('Log in','go:login','full')+btn('Create an account','go:signup','secondary full')+'</div></div>';let title=p==='login'?'Welcome back':p==='signup'?'Create account':'Forgot password';let desc=p==='login'?'Log in to your membership account.':p==='signup'?'Join our café community and start your membership.':'Enter your registered email address to request a password reset.';let heading='<div class="auth-intro"><h1>'+title+'</h1><p class="small">'+desc+'</p></div>';let fields=p==='login'?field('email','Email address','email','you@example.com')+field('password','Password','password','Enter password')+'<div style="text-align:right"><button type="button" class="text-btn" data-action="go:forgot">Forgot password?</button></div>':p==='signup'?field('name','Full Name','text','Enter your full name')+field('phone','Phone Number','tel','09 …')+field('email','Email','email','you@example.com')+field('password','Password','password','At least 8 characters')+field('confirm','Confirm Password','password','Re-enter password'):field('email','Email address','email','you@example.com');return '<div class="auth"><button class="auth-back" data-action="back">'+I('back')+' Back</button><div class="auth-logo">'+logo('logo-large')+'</div>'+heading+'<form class="form" data-form="'+p+'">'+fields+'<div class="form-error" role="alert"></div><button class="btn full" type="submit">'+(p==='login'?'Log in':p==='signup'?'Create account':'Request reset link')+'</button></form>'+(p==='login'?btn('Use demo account','demo-login','secondary full')+'<div class="auth-footer">Don’t have an account? <button class="text-btn" data-action="go:signup">Sign up</button></div>':p==='signup'?'<div class="auth-footer">Already a member? <button class="text-btn" data-action="go:login">Log in</button></div>':btn('Back to login','go:login','secondary full'))+'<p class="caption">Design prototype. No live authentication service is connected.</p></div>'}
function createPost(){return '<div class="pane" style="padding-top:16px"><div class="row">'+pic('woman','Member profile image','avatar')+'<div><b>'+E(S.member.name)+'</b><p class="caption">Visible to registered members</p></div></div><form class="stack12" data-form="post"><div class="field"><label for="postText">Your post</label><textarea id="postText" name="postText" placeholder="Share your café moment...">'+E(S.postText)+'</textarea></div><label for="postImage" class="btn secondary full" style="cursor:pointer">'+I('image')+' Choose image</label><input id="postImage" type="file" accept="image/*" class="sr-only"><div id="draftPreview">'+(S.draftImage?'<img class="image-preview" src="'+E(S.draftImage)+'" alt="Post image preview">'+btn('Remove image','remove-image','tertiary'):'')+'</div><div class="form-error" role="alert"></div><button class="btn full" type="submit">Publish post</button></form></div>'}
function subprofile(){let p=S.page;let content='';if(p==='card')content=membership()+'<p class="caption">Card preview only · current benefit validity to be confirmed.</p>';else if(p==='qr')content=memberQr();else if(p==='personal')content=personalInformation();else if(p==='policy')content=membershipPolicy();else if(p==='preferences')content='<div class="surface stack8"><h3>Notifications</h3>'+[['announcements','Café announcements'],['points','Point updates'],['community','Community activity']].map(([k,l])=>'<button class="switch-row" data-action="toggle-pref:'+k+'" role="switch" aria-checked="'+S.preferences[k]+'"><span class="grow">'+l+'</span><span class="switch '+(S.preferences[k]?'on':'')+'"></span></button>').join('')+'<p class="caption">Preferences are saved for this prototype session.</p></div>';else if(p==='account')content='<div class="settings-list">'+settingRow('Personal Information','user','go:personal')+settingRow('Change Password','lock','go:password')+settingRow('Notification Settings','bell','go:preferences')+'</div>';else if(p==='password')content='<form class="form stack" data-form="password">'+field('current','Current password','password','Enter current password')+field('password','New password','password','At least 8 characters')+field('confirm','Confirm new password','password','Re-enter password')+'<div class="form-error" role="alert"></div><button class="btn full" type="submit">Update password</button><p class="caption">Demo only. No real password is stored or updated.</p></form>';else if(p==='help')content='<div class="surface stack12"><h3>How can we help?</h3><p class="small">For membership or café enquiries, contact the café team during opening hours.</p>'+btn(I('pin')+' View branch information','tab:branches','secondary full')+'<p class="caption">Official support channels will be confirmed before launch.</p></div>';return '<div class="pane" style="padding-top:16px">'+content+'</div>'}
function render(reset=true){destroyBannerCarousel();let sc=$('screen'),top=sc.scrollTop;mainHeader();previewNav();let renderers={home,points,feed,branches,profile,catalog:catalogView,product:productView,notifications,post:createPost};let ht=authPages.includes(S.page)?authView(S.page):renderers[S.page]?renderers[S.page]():subprofile();sc.innerHTML=ht;if(S.page==='catalog')catalogItems();if(S.page==='home')mountBannerCarousel();sc.scrollTop=reset?0:top;document.title='Moe Wai Kyaw Café — '+(labels[S.page]||'Customer App')}
/* Home carousel controller. One timer, one controller, one mounted track. */
let bannerTimer = null;
let bannerTransitionTimer = null;
let bannerMoving = false;
let bannerController = null;
let bannerArea = null;
let bannerTrack = null;
const bannerPauses = new Set();
const reducedBannerMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function stopBannerAutoplay() {
  if (bannerTimer !== null) clearTimeout(bannerTimer);
  bannerTimer = null;
}
function carouselMounted() {
  return S.page === 'home' && bannerArea?.isConnected && bannerTrack?.isConnected;
}
function scheduleBannerAutoplay() {
  stopBannerAutoplay();
  if (!carouselMounted() || document.hidden || bannerPauses.size || banners.length < 2) return;
  bannerTimer = setTimeout(() => {
    bannerTimer = null;
    if (carouselMounted() && !document.hidden && !bannerPauses.size) {
      changeBanner(S.banner + 1, 1);
    }
  }, BANNER_AUTOPLAY_MS);
}
function pauseBanner(reason, paused) {
  if (paused) bannerPauses.add(reason);
  else bannerPauses.delete(reason);
  scheduleBannerAutoplay();
}
function bannerTransform(position) {
  return 'translate3d(-'+(position*100)+'%,0,0)';
}
function snapBanner(position) {
  if (!bannerTrack) return;
  bannerTrack.classList.add('carousel-no-transition');
  bannerTrack.style.transform = bannerTransform(position);
  // Commit the invisible snap before enabling the next sliding transition.
  void bannerTrack.offsetWidth;
  bannerTrack.classList.remove('carousel-no-transition');
}
function finishBannerTransition() {
  if (bannerTransitionTimer !== null) clearTimeout(bannerTransitionTimer);
  bannerTransitionTimer = null;
  if (!bannerMoving) return;
  bannerMoving = false;
  snapBanner(S.banner+1);
}
function updateBannerControls() {
  if (!bannerArea) return;
  bannerArea.querySelectorAll('.carousel-panel').forEach(panel => {
    const active = panel.dataset.carouselClone === 'false' && Number(panel.dataset.bannerIndex) === S.banner;
    panel.inert = !active;
    panel.setAttribute('aria-hidden',String(!active));
  });
  bannerArea.querySelectorAll('.carousel-dots button').forEach((button,i) => {
    const active = i === S.banner;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  });
}
function changeBanner(target, direction=0) {
  if (!carouselMounted() || !Number.isFinite(target)) return;
  stopBannerAutoplay();
  const count = banners.length;
  const next = ((Math.trunc(target)%count)+count)%count;
  // A manual tap during a transition completes the prior snap immediately.
  finishBannerTransition();
  const previous = S.banner;
  if (next === previous) { scheduleBannerAutoplay(); return; }
  let position = next+1;
  if (previous === count-1 && next === 0 && direction >= 0) position = count+1;
  else if (previous === 0 && next === count-1 && direction <= 0) position = 0;
  S.banner = next;
  updateBannerControls();
  if (reducedBannerMotion()) snapBanner(next+1);
  else {
    bannerMoving = true;
    bannerTrack.style.transform = bannerTransform(position);
    // Fallback handles interrupted or unreported transitionend events.
    bannerTransitionTimer = setTimeout(finishBannerTransition,BANNER_SLIDE_MS+80);
  }
  scheduleBannerAutoplay();
}
function destroyBannerCarousel() {
  stopBannerAutoplay();
  if (bannerTransitionTimer !== null) clearTimeout(bannerTransitionTimer);
  bannerTransitionTimer = null;
  bannerMoving = false;
  bannerController?.abort();
  bannerController = null;
  bannerArea = null;
  bannerTrack = null;
  bannerPauses.clear();
}
function mountBannerCarousel() {
  destroyBannerCarousel();
  bannerArea = $('heroArea');
  bannerTrack = $('heroTrack');
  const viewport = $('heroSlide');
  if (!bannerArea || !bannerTrack || !viewport) return;
  bannerController = new AbortController();
  const signal = bannerController.signal;
  // Do not animate initial placement or route-return placement.
  snapBanner(S.banner+1);
  updateBannerControls();
  bannerTrack.addEventListener('transitionend',e=>{
    if(e.target===bannerTrack && e.propertyName==='transform') finishBannerTransition();
  },{signal});

  // Native pointer events support touch swipes, mouse drags and styluses.
  // Vertical scrolling is preserved by touch-action: pan-y on the viewport.
  let gesture = null, suppressClick = false;
  bannerArea.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button!==0) return;
    suppressClick = false;
    gesture = {id:e.pointerId,x:e.clientX,y:e.clientY,swipe:viewport.contains(e.target)};
    pauseBanner('keyboard',false);
    pauseBanner('pointer',true);
  },{signal});
  window.addEventListener('pointerup',e=>{
    if (!gesture || e.pointerId!==gesture.id) return;
    const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
    const horizontal=gesture.swipe && Math.abs(dx)>Math.abs(dy)*1.15;
    suppressClick=horizontal && Math.abs(dx)>12;
    gesture=null;
    if (horizontal && Math.abs(dx)>=BANNER_SWIPE_THRESHOLD) {
      const direction=dx<0?1:-1;
      changeBanner(S.banner+direction,direction);
    }
    pauseBanner('pointer',false);
  },{signal});
  window.addEventListener('pointercancel',e=>{
    if (gesture && e.pointerId===gesture.id) {
      gesture=null;suppressClick=false;pauseBanner('pointer',false);
    }
  },{signal});
  window.addEventListener('blur',()=>{
    gesture=null;suppressClick=false;pauseBanner('pointer',false);pauseBanner('hover',false);
  },{signal});
  bannerArea.addEventListener('click',e=>{
    if(suppressClick && e.detail!==0){
      e.preventDefault();e.stopImmediatePropagation();suppressClick=false;
    }
  },{capture:true,signal});
  viewport.addEventListener('dragstart',e=>e.preventDefault(),{signal});

  // Desktop hover and keyboard focus pause playback only while engaged.
  viewport.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse') pauseBanner('hover',true);
  },{signal});
  viewport.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse') pauseBanner('hover',false);
  },{signal});
  bannerArea.addEventListener('focusin',e=>pauseBanner('keyboard',e.target.matches(':focus-visible')),{signal});
  bannerArea.addEventListener('focusout',e=>{
    const next=e.relatedTarget;
    pauseBanner('keyboard',!!(next && bannerArea?.contains(next) && next.matches(':focus-visible')));
  },{signal});
  bannerArea.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      const direction=e.key==='ArrowRight'?1:-1;
      changeBanner(S.banner+direction,direction);
      bannerArea.querySelectorAll('.carousel-dots button')[S.banner]?.focus();
    }
  },{signal});

  // Keep playback stopped when the browser tab is not visible.
  document.addEventListener('visibilitychange',scheduleBannerAutoplay,{signal});
  scheduleBannerAutoplay();
}
function go(p,{replace=false}={}){if(!replace&&S.page!==p)S.history.push(S.page);S.page=p;if(tabs.some(t=>t[0]===p))S.tab=p;closeSheet();render()}
function tab(p){S.history=[];S.tab=p;S.page=p;S.loggedIn=true;closeSheet();render()}
function back(){let p=S.history.pop();if(!p)p=authPages.includes(S.page)?'welcome':S.tab;S.page=p;closeSheet();render()}
function toast(t){let existing=$('device').querySelector('.toast');if(existing)existing.remove();let x=document.createElement('div');x.className='toast';x.setAttribute('role','status');x.innerHTML=I('check')+'<span>'+E(t)+'</span>';$('device').appendChild(x);clearTimeout(S.toastTimer);S.toastTimer=setTimeout(()=>x.remove(),2800)}
let sheetPreviousFocus=null;function sheet(title,content){sheetPreviousFocus=document.activeElement;$('overlay').innerHTML='<div class="sheet-scrim" data-action="close-sheet"><div class="sheet" role="dialog" aria-modal="true" aria-label="'+E(title)+'"><div class="row between"><h3>'+E(title)+'</h3><button class="close" data-action="close-sheet" aria-label="Close">'+I('close')+'</button></div>'+content+'</div></div>';$('overlay').querySelector('.close').focus()}
function closeSheet(){if($('overlay').innerHTML){$('overlay').innerHTML='';if(sheetPreviousFocus?.isConnected)sheetPreviousFocus.focus()}}
function comments(id){let p=S.posts.find(p=>p.id===id);if(!p)return;sheet('Comments · '+p.comments.length,'<div class="comment-list">'+(p.comments.length?p.comments.map(c=>'<div class="comment">'+pic(c.img||'woman','Member avatar','avatar')+'<div class="comment-content"><b class="small">'+E(c.name)+'</b><div class="small">'+E(c.text)+'</div><span class="caption">'+E(c.time)+'</span></div></div>').join(''):'<p class="small">No comments yet. Start the conversation.</p>')+'</div><form class="stack8" data-form="comment" data-id="'+id+'"><div class="field"><label for="commentText">Write a comment</label><input id="commentText" name="comment" placeholder="Write a comment..." required maxlength="500"></div><div class="form-error" role="alert"></div><button class="btn full" type="submit">Post comment</button></form>')}
function loginDemo(){S.loggedIn=true;S.history=[];S.page='home';S.tab='home';S.member={name:'May Thazin',email:'may.thazin@example.com',phone:'09 000 000 000',id:'MWK-000125',serial:'0125',birthday:'',vip:true,points:2450,total:2650};S.notifications=structuredClone(notifs);S.pointFilter='All';render();toast('Demo member signed in')}
function action(a){let [op,...tail]=a.split(':');let v=tail.join(':');switch(op){
case'preview':closeSheet();S.loggedIn=!authPages.includes(v);S.history=[];S.page=v;if(tabs.some(t=>t[0]===v))S.tab=v;S.query='';S.category='All';render();break;
case'tab':tab(v);break;case'go':if(v==='post'){S.postText='';S.draftImage=null}go(v);break;case'back':back();break;
case'slide':changeBanner(Number(v));break;
case'catalog':S.category=v||'All';S.query='';go('catalog');break;case'product':S.productId=v;go('product');break;
case'category':S.category=v;document.querySelectorAll('#menuFilters .pill').forEach(b=>{let active=b.textContent===v;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});catalogItems();break;
case'point-filter':S.pointFilter=v;render(false);break;case'feed-filter':S.feedFilter=v;render(false);break;
case'like':{let p=S.posts.find(x=>x.id===Number(v));p.liked=!p.liked;p.likes+=p.liked?1:-1;render(false);break;}
case'comments':comments(Number(v));break;case'close-sheet':closeSheet();break;
case'post-image':S.draftImage=null;S.postText='';go('post');$('postImage').click();break;
case'remove-image':S.draftImage=null;$('draftPreview').innerHTML='';$('postImage').value='';break;
case'directions':{let b=branchData.find(x=>x.id===v);sheet('Directions',mapPreview()+'<h3>'+E(b.name)+'</h3><p class="small">'+E(b.address)+'</p><div class="notice gold-notice">'+I('info')+'<p class="small">This is a sample location. Live directions will use the verified branch map coordinates when supplied.</p></div>'+btn('Close','close-sheet','secondary full'));break}
case'read-all':S.notifications.forEach(n=>n.read=true);render(false);toast('All notifications marked as read');break;
case'notification':{let n=S.notifications.find(x=>x.id===Number(v));n.read=true;if(n.target.startsWith('product:'))action(n.target);else go(n.target);break}
case'toggle-pref':S.preferences[v]=!S.preferences[v];render(false);break;
case'toggle-password':{let inp=$(v);inp.type=inp.type==='password'?'text':'password';let b=document.querySelector('[data-action="toggle-password:'+v+'"]');b.setAttribute('aria-label',inp.type==='password'?'Show password':'Hide password');break}
case'logout':sheet('Log out?','<p>Do you want to leave your member account?</p><div class="row">'+btn('Cancel','close-sheet','secondary grow')+btn('Log out','confirm-logout','grow')+'</div>');break;
case'confirm-logout':S.loggedIn=false;S.history=[];S.page='welcome';closeSheet();render();break;
case'demo-login':loginDemo();break;
default:console.warn('Unmapped action',op,v)
}}
$('device').addEventListener('click',e=>{let el=e.target.closest('[data-action]');if(!el)return;if(el.classList.contains('sheet-scrim')&&e.target!==el)return;action(el.dataset.action)});
$('previewNav').addEventListener('click',e=>{let el=e.target.closest('[data-action]');if(el)action(el.dataset.action)});
$('device').addEventListener('input',e=>{if(e.target.id==='menuSearch'){S.query=e.target.value;catalogItems()}if(e.target.id==='postText')S.postText=e.target.value});
$('device').addEventListener('change',e=>{if(e.target.id==='postImage'&&e.target.files?.[0]){let file=e.target.files[0];if(!file.type.startsWith('image/')||file.size>8*1024*1024){toast('Choose an image under 8 MB');return}let reader=new FileReader();reader.onload=()=>{S.draftImage=reader.result;$('draftPreview').innerHTML='<img class="image-preview" src="'+E(reader.result)+'" alt="Post image preview">'+btn('Remove image','remove-image','tertiary')};reader.readAsDataURL(file)}});
$('device').addEventListener('submit',e=>{let f=e.target.closest('form[data-form]');if(!f)return;e.preventDefault();let d=Object.fromEntries(new FormData(f)),err=f.querySelector('.form-error');let type=f.dataset.form;err.textContent='';
if(type==='signup'){if(!d.name.trim()){err.textContent='Enter your full name.';return}if(!/^\+?[0-9 ()-]{7,18}$/.test(d.phone)){err.textContent='Enter a valid phone number.';return}if(d.password!==d.confirm){err.textContent='Passwords do not match.';return}S.member={name:d.name.trim(),email:d.email,phone:d.phone,id:'MWK-DEMO-NEW',serial:'',birthday:'',vip:false,points:0,total:0};S.loggedIn=true;S.history=[];S.pointFilter='All';S.notifications=[{id:101,title:'Welcome to Moe Wai Kyaw',desc:'Your demo membership is ready to explore.',time:'Just now',icon:'star',target:'profile',read:false}];tab('home');toast('Demo account created');}
else if(type==='login'){S.loggedIn=true;S.member.email=d.email;S.pointFilter='All';tab('home');toast('Demo sign-in complete')}
else if(type==='forgot'){sheet('Reset request preview','<div class="notice gold-notice">'+I('mail')+'<p class="small">A live service would send a reset link to '+E(d.email)+'. No email was sent in this prototype.</p></div>'+btn('Back to login','go:login','full'))}
else if(type==='password'){if(d.password!==d.confirm){err.textContent='Passwords do not match.';return}f.reset();toast('Password update preview complete')}
else if(type==='post'){let value=d.postText.trim();if(!value&&!S.draftImage){err.textContent='Write a post or choose an image.';return}S.posts.unshift({id:Date.now(),name:S.member.name,img:'woman',time:'Just now',text:value,image:S.draftImage,custom:true,likes:0,liked:false,comments:[]});S.draftImage=null;S.postText='';S.feedFilter='All';tab('feed');toast('Post published in this demo')}
else if(type==='comment'){let value=d.comment.trim();if(!value){err.textContent='Enter a comment.';return}let p=S.posts.find(x=>x.id===Number(f.dataset.id));p.comments.push({name:S.member.name,text:value,time:'Just now',img:'woman'});render(false);comments(p.id);toast('Comment added')}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.key==='Tab'&&$('overlay').innerHTML){let els=[...$('overlay').querySelectorAll('button,input,textarea,[tabindex="0"]')].filter(x=>!x.disabled);if(e.shiftKey&&document.activeElement===els[0]){e.preventDefault();els.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===els.at(-1)){e.preventDefault();els[0].focus()}}});
render();
