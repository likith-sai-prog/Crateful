const BOXES=[
{id:'b1',name:'Pagebound',cat:'Books',ico:'📚',price:24,desc:'One hand-picked paperback and a bookmark, plus a reading-nook treat.'},
{id:'b2',name:'Crunch Club',cat:'Snacks',ico:'🍿',price:19,desc:'Eight small-batch snacks from independent makers, sweet and savoury.'},
{id:'b3',name:'Glow Ritual',cat:'Beauty',ico:'💄',price:29,desc:'Five full and travel-size skincare and beauty finds, cruelty-free.'},
{id:'b4',name:'Inkwell',cat:'Stationery',ico:'✒️',price:18,desc:'Fine pens, washi tape, and a themed notebook for planners and doodlers.'},
{id:'b5',name:'Calm Hour',cat:'Self-care',ico:'🕯️',price:26,desc:'Candles, tea, and bath goodies to help you properly switch off.'},
{id:'b6',name:'Gadget Drawer',cat:'Tech',ico:'🔌',price:32,desc:'Useful desk and travel accessories: cables, stands, and clever little tools.'}];
const PLANS=[{id:'m',name:'Monthly',months:1,disc:0,note:'Billed monthly'},{id:'q',name:'Quarterly',months:3,disc:.10,note:'Save 10%'},{id:'a',name:'Annual',months:12,disc:.20,note:'Save 20%'}];
const SEED=[['Aarav Sharma','Crunch Club','Monthly','active'],['Meera Iyer','Pagebound','Quarterly','active'],['Rohan Gupta','Glow Ritual','Annual','paused'],['Sana Khan','Inkwell','Monthly','cancelled'],['Isha Verma','Calm Hour','Quarterly','active']];
let S={cart:[],subs:[],orders:[],off:[]};
try{const r=localStorage.getItem('crateful');if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem('crateful',JSON.stringify(S))}catch(e){}};
const $=s=>document.querySelector(s);
const box=id=>BOXES.find(b=>b.id===id), plan=id=>PLANS.find(p=>p.id===id);
const cost=(bid,pid)=>{const b=box(bid),p=plan(pid);return b.price*p.months*(1-p.disc)};
const money=n=>'$'+n.toFixed(2);
const nextDate=()=>{const d=new Date();d.setMonth(d.getMonth()+1,1);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
let cat='All',selPlan={},confirmId=null;
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2200)}
function nav(){const v=view();const items=[['shop','Shop'],['cart','Cart ('+S.cart.length+')'],['account','My boxes'],['admin','Admin']];
$('#nav').innerHTML=items.map(([k,l])=>`<a href="#${k}" class="${v===k?'on':''}">${l}</a>`).join('')}
const view=()=>(location.hash.slice(1)||'home').split('-')[0];
function render(){nav();const v=view();window.scrollTo(0,0);
$('#app').innerHTML=({home,shop,detail,cart,checkout,account,admin}[v]||home)();}
function home(){return `<div class="hero"><h1>Little boxes of <span style="color:var(--ac)">big joy</span>.</h1>
<p class="mu">Pick a theme, pick a plan, and we’ll deliver something lovely every month. Pause or cancel whenever you like, no questions asked.</p>
<button class="btn" onclick="location.hash='shop'">Browse boxes</button></div>
<div class="grid">${[['🎁','Curated by humans','Every box is assembled by our small team of themed curators.'],['🔁','Flexible plans','Monthly, quarterly, or annual. The longer you commit, the more you save.'],['⏸️','You’re in control','Pause, resume, or cancel from your dashboard in a click.']].map(x=>`<div class="card"><div class="ico">${x[0]}</div><b>${x[1]}</b><p class="mu">${x[2]}</p></div>`).join('')}</div>`}
function shop(){const cats=['All',...new Set(BOXES.map(b=>b.cat))];
const list=BOXES.filter(b=>cat==='All'||b.cat===cat);
return `<h2 style="margin-top:0">Choose your box</h2><div class="chips">${cats.map(c=>`<button class="chip ${c===cat?'on':''}" onclick="cat='${c}';render()">${c}</button>`).join('')}</div>
<div class="grid">${list.map(b=>`<div class="card"><div class="ico">${b.ico}</div><div class="row sp"><b>${b.name}</b><span class="mu">${b.cat}</span></div>
<p class="mu">${b.desc}</p><div class="row sp"><b>${money(b.price)}<small class="mu">/mo</small></b>${S.off.includes(b.id)?'<span class="badge cancelled">Sold out</span>':`<button class="btn" onclick="location.hash='detail-${b.id}'">Select plan</button>`}</div></div>`).join('')}</div>`}
function detail(){const id=location.hash.split('-')[1],b=box(id);if(!b)return shop();const pid=selPlan[id]||'m';
return `<button class="btn g" onclick="location.hash='shop'">← Back</button>
<div class="card" style="margin-top:14px"><div class="ico">${b.ico}</div><h1 style="font-size:30px">${b.name}</h1><p class="mu">${b.desc}</p>
<b>Select your plan</b><div class="plans">${PLANS.map(p=>`<div class="plan ${p.id===pid?'on':''}" onclick="selPlan['${id}']='${p.id}';render()"><b>${p.name}</b><div class="mu" style="font-size:13px">${p.note}</div><div>${money(cost(id,p.id))}</div></div>`).join('')}</div>
<button class="btn" onclick="addCart('${id}','${pid}')">Add to cart · ${money(cost(id,pid))}</button></div>`}
function addCart(b,p){if(S.cart.some(c=>c.b===b)){toast('Already in your cart');return}S.cart.push({b,p});save();toast('Added to cart');location.hash='cart';render()}
function cart(){if(!S.cart.length)return `<h2>Your cart</h2><p class="mu">It’s empty. <a href="#shop" style="color:var(--ac)">Find a box</a>.</p>`;
const tot=S.cart.reduce((a,c)=>a+cost(c.b,c.p),0);
return `<h2 style="margin-top:0">Your cart</h2>${S.cart.map((c,i)=>`<div class="card row sp" style="margin-bottom:10px"><div><b>${box(c.b).ico} ${box(c.b).name}</b><div class="mu">${plan(c.p).name} plan</div></div><div class="row"><b>${money(cost(c.b,c.p))}</b><button class="btn g" onclick="S.cart.splice(${i},1);save();render()">Remove</button></div></div>`).join('')}
<div class="row sp"><h2>Total: ${money(tot)}</h2><button class="btn" onclick="location.hash='checkout'">Checkout</button></div>`}
function checkout(){if(!S.cart.length)return cart();const tot=S.cart.reduce((a,c)=>a+cost(c.b,c.p),0);
return `<h2 style="margin-top:0">Checkout</h2><div class="card"><label>Full name<input id="fn" autocomplete="name"></label><label>Email<input id="em" type="email" autocomplete="email"></label><label>Delivery address<input id="ad" autocomplete="street-address"></label>
<label>Card number (demo only, nothing is charged)<input id="cc" placeholder="4242 4242 4242 4242" inputmode="numeric"></label>
<p id="err" style="color:var(--er)"></p><button class="btn" onclick="place()">Pay ${money(tot)}</button></div>`}
function place(){const g=i=>$('#'+i).value.trim();
if(!g('fn')||!/\S+@\S+\.\S+/.test(g('em'))||!g('ad')||g('cc').replace(/\s/g,'').length<12){$('#err').textContent='Please complete all fields with valid details.';return}
const id='ORD-'+(1000+S.orders.length+1);
S.orders.unshift({id,date:new Date().toLocaleDateString('en-GB'),total:S.cart.reduce((a,c)=>a+cost(c.b,c.p),0),items:S.cart.map(c=>box(c.b).name+' ('+plan(c.p).name+')')});
S.cart.forEach(c=>S.subs.push({id:'s'+Date.now()+c.b,b:c.b,p:c.p,status:'active'}));S.cart=[];save();toast('Order '+id+' placed!');location.hash='account';render()}
function setStatus(id,st){const s=S.subs.find(x=>x.id===id);s.status=st;confirmId=null;save();render();toast('Subscription '+st)}
function account(){
const subs=S.subs.map(s=>{const b=box(s.b),p=plan(s.p),a=s.status==='active';
return `<div class="card" style="margin-bottom:10px"><div class="row sp"><b>${b.ico} ${b.name} · ${p.name}</b><span class="badge ${s.status}">${s.status}</span></div>
<p class="mu">${a?'Next box ships '+nextDate()+' · renews at '+money(cost(s.b,s.p)):s.status==='paused'?'Paused. No charges until you resume.':'Cancelled. No further charges.'}</p>
<div class="row">${s.status==='active'?`<button class="btn g" onclick="setStatus('${s.id}','paused')">Pause</button>`:''}${s.status==='paused'?`<button class="btn" onclick="setStatus('${s.id}','active')">Resume</button>`:''}${s.status!=='cancelled'?`<button class="btn d" onclick="confirmId='${s.id}';render()">Cancel</button>`:''}</div></div>`}).join('')||`<p class="mu">No subscriptions yet. <a href="#shop" style="color:var(--ac)">Start with a box</a>.</p>`;
const modal=confirmId?`<div class="modal"><div class="card"><b>Cancel this subscription?</b><p class="mu">You won’t be charged again. You can always subscribe again later.</p><div class="row"><button class="btn d" onclick="setStatus('${confirmId}','cancelled')">Yes, cancel</button><button class="btn g" onclick="confirmId=null;render()">Keep it</button></div></div></div>`:'';
return `<h2 style="margin-top:0">My subscriptions</h2>${subs}<h2>Order history</h2>${S.orders.length?`<div class="tw"><table><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th></tr>${S.orders.map(o=>`<tr><td>${o.id}</td><td>${o.date}</td><td>${o.items.join(', ')}</td><td>${money(o.total)}</td></tr>`).join('')}</table></div>`:'<p class="mu">No orders yet.</p>'}${modal}`}
function admin(){const mine=S.subs.map(s=>['You (customer)',box(s.b).name,plan(s.p).name,s.status]);
const all=[...SEED,...mine];const act=all.filter(r=>r[3]==='active').length;
const mrr=all.filter(r=>r[3]==='active').reduce((a,r)=>{const b=BOXES.find(x=>x.name===r[1]),p=PLANS.find(x=>x.name===r[2]);return a+b.price*(1-p.disc)},0);
return `<h2 style="margin-top:0">Admin console <span class="badge paused">demo</span></h2>
<div class="stats"><div class="card stat"><b>${act}</b>Active</div><div class="card stat"><b>${all.filter(r=>r[3]==='paused').length}</b>Paused</div><div class="card stat"><b>${all.filter(r=>r[3]==='cancelled').length}</b>Cancelled</div><div class="card stat"><b>${money(mrr)}</b>Monthly revenue</div></div>
<h2>Manage boxes</h2><div class="tw"><table><tr><th>Box</th><th>Category</th><th>Price</th><th>Availability</th></tr>${BOXES.map(b=>`<tr><td>${b.ico} ${b.name}</td><td>${b.cat}</td><td>${money(b.price)}</td><td><button class="btn g" onclick="togg('${b.id}')">${S.off.includes(b.id)?'Sold out · re-open':'Available · close'}</button></td></tr>`).join('')}</table></div>
<h2>Subscribers</h2><div class="tw"><table><tr><th>Customer</th><th>Box</th><th>Plan</th><th>Status</th></tr>${all.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td><span class="badge ${r[3]}">${r[3]}</span></td></tr>`).join('')}</table></div>`}
function togg(id){S.off=S.off.includes(id)?S.off.filter(x=>x!==id):[...S.off,id];save();render()}
window.addEventListener('hashchange',render);render();
