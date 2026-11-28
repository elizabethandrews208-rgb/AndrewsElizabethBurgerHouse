 // === SETTINGS: change these ===
const WA_NUMBER="2348136590674"; // restaurant WhatsApp, international format, no +
const DELIVERY_FEE=1000, CUR="₦";
const MENU=[
{id:1,c:"Burgers",n:"Classic Ember Burger",d:"Beef patty, cheddar, lettuce, tomato, house sauce",p:5500,e:"🍔",b:"Bestseller"},
{id:2,c:"Burgers",n:"Smoky BBQ Burger",d:"Flame‑grilled beef, BBQ glaze, onion rings, bacon",p:6500,e:"🍔",b:"Hot deal"},
{id:3,c:"Burgers",n:"Spicy Jalapeño Burger",d:"Jalapeños, pepper jack, chilli mayo",p:6500,e:"🌶️",b:"New"},
{id:4,c:"Burgers",n:"Double Stack",d:"Two patties, double cheese, pickles",p:8000,e:"🍔"},
{id:5,c:"Fries",n:"Classic Fries",d:"Crispy, salted, golden",p:2000,e:"🍟"},
{id:6,c:"Fries",n:"Loaded Cheese Fries",d:"Cheese sauce, bacon bits, spring onion",p:3500,e:"🍟"},
{id:7,c:"Chicken",n:"Crispy Chicken Burger",d:"Buttermilk fried chicken, slaw, mayo",p:5800,e:"🍗"},
{id:8,c:"Chicken",n:"Wings (8 pcs)",d:"Peri‑peri or honey BBQ",p:6000,e:"🍗"},
{id:9,c:"Drinks",n:"Coke / Fanta / Sprite",d:"Chilled 50cl",p:800,e:"🥤"},
{id:10,c:"Drinks",n:"Chapman",d:"Fresh, fruity, over ice",p:1800,e:"🍹"},
{id:11,c:"Desserts",n:"Vanilla Shake",d:"Thick and creamy",p:3000,e:"🍦"},
{id:12,c:"Desserts",n:"Choco Brownie",d:"Warm with ice cream",p:3200,e:"🍫"},
{id:13,c:"Combos",n:"Meal of the Day",d:"Burger + Fries + Drink — save 20%",p:7500,e:"🍱",b:"Save 20%"}
];
const CATS=["All",...new Set(MENU.map(m=>m.c))];
let cat="All",q="",mode="Delivery",cart={};
try{cart=JSON.parse(localStorage.getItem("eg_cart")||"{}")}catch(e){}
const $=i=>document.getElementById(i),fmt=n=>CUR+n.toLocaleString("en-NG");
function save(){try{localStorage.setItem("eg_cart",JSON.stringify(cart))}catch(e){}}
function renderMenu(){
$("chips").innerHTML=CATS.map(c=>`<button class="chip ${c===cat?"on":""}" data-c="${c}">${c}</button>`).join("");
const list=MENU.filter(m=>(cat==="All"||m.c===cat)&&(m.n+m.d).toLowerCase().includes(q));
$("menu").innerHTML=list.length?`<h2>${cat==="All"?"Popular picks":cat}</h2><div class="grid">`+list.map(m=>`<div class="item">${m.b?`<span class="badge">${m.b}</span>`:""}<div class="pic">${m.e}</div><h3>${m.n}</h3><p>${m.d}</p><div class="row"><span class="price">${fmt(m.p)}</span><button class="add" data-a="${m.id}" aria-label="Add ${m.n}">+</button></div></div>`).join("")+"</div>":'<p class="empty">No meals match your search.</p>';}
function total(){return Object.entries(cart).reduce((s,[id,n])=>s+MENU.find(m=>m.id==id).p*n,0)}
function renderCart(){
const e=Object.entries(cart),cnt=e.reduce((s,x)=>s+x[1],0);
$("cc").textContent=cnt;
$("ci").innerHTML=e.length?e.map(([id,n])=>{const m=MENU.find(x=>x.id==id);return `<div class="ci"><div><strong>${m.n}</strong><br><small>${fmt(m.p)}</small></div><div class="q"><button data-d="-${id}">−</button><span>${n}</span><button data-d="${id}">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty.</p>';
const fee=mode==="Delivery"&&e.length?DELIVERY_FEE:0;
$("tt").textContent=fmt(total()+fee);$("ad").style.display=mode==="Delivery"?"":"none";save();}
function add(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];renderCart()}
const open=o=>document.body.classList.toggle("open",o);
document.addEventListener("click",e=>{
const t=e.target.closest("button");if(!t)return;
if(t.dataset.c){cat=t.dataset.c;renderMenu()}
else if(t.dataset.a){add(t.dataset.a,1);t.textContent="✓";setTimeout(()=>t.textContent="+",600)}
else if(t.dataset.d){const v=t.dataset.d;add(Math.abs(v),v<0?-1:1)}
else if(t.dataset.m){mode=t.dataset.m;document.querySelectorAll(".seg button").forEach(b=>b.classList.toggle("on",b===t));renderCart()}});
$("s").oninput=e=>{q=e.target.value.toLowerCase();renderMenu()};
$("cb").onclick=()=>open(true);$("cx").onclick=$("ov").onclick=()=>open(false);
$("hb").onclick=()=>{cat="Combos";renderMenu();window.scrollTo({top:300,behavior:"smooth"})};
$("wa").onclick=()=>{
const e=Object.entries(cart),nm=$("nm").value.trim(),ph=$("ph").value.trim(),ad=$("ad").value.trim();
if(!e.length)return $("er").textContent="Add something to your cart first.";
if(!nm||!ph)return $("er").textContent="Please enter your name and phone number.";
if(mode==="Delivery"&&!ad)return $("er").textContent="Please enter your delivery address.";
$("er").textContent="";
const fee=mode==="Delivery"?DELIVERY_FEE:0;
let msg=`*New order — Ember & Grill*\n\n`+e.map(([id,n])=>{const m=MENU.find(x=>x.id==id);return `${n} × ${m.n} — ${fmt(m.p*n)}`}).join("\n");
msg+=`\n\nSubtotal: ${fmt(total())}`+(fee?`\nDelivery: ${fmt(fee)}`:"")+`\n*Total: ${fmt(total()+fee)}*\n\nType: ${mode}\nName: ${nm}\nPhone: ${ph}`+(mode==="Delivery"?`\nAddress: ${ad}`:"")+($("nt").value.trim()?`\nNotes: ${$("nt").value.trim()}`:"");
window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank");};
renderMenu();renderCart();