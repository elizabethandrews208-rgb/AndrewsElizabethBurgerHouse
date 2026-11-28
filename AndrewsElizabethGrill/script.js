/* ---------- MENU DATA: edit names, prices, images ---------- */
var WA="2348136590674";
var MENU=[
 {c:"Burgers",i:[
  {n:"Classic Beef Burger",d:"Beef patty, lettuce, tomato, cheese, house sauce.",p:4500,img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=70",e:"🍔"},
  {n:"Double Ember Stack",d:"Two flame-grilled patties, double cheese, caramelised onions.",p:6500,img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=70",e:"🍔"},
  {n:"Spicy Chicken Burger",d:"Crispy chicken, jalapeño, spicy mayo.",p:4800,img:"https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=70",e:"🍗"}]},
 {c:"Sides",i:[
  {n:"Crispy Fries",d:"Golden, salted, served hot.",p:1800,img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=70",e:"🍟"},
  {n:"Chicken Wings (6pc)",d:"Smoky grilled wings with dip.",p:3500,img:"https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=600&q=70",e:"🍗"}]},
 {c:"Drinks",i:[
  {n:"Chapman",d:"Chilled Nigerian classic.",p:2000,img:"https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=70",e:"🥤"},
  {n:"Milkshake",d:"Vanilla, chocolate or strawberry.",p:2500,img:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=70",e:"🥛"}]}
];
var $=function(id){return document.getElementById(id)};
var cart={},mode="Delivery",cat="All";
var fmt=function(n){return "₦"+n.toLocaleString()};

/* ---------- MENU RENDER ---------- */
function chips(){
  var h=["All"].concat(MENU.map(function(m){return m.c}));
  $("chips").innerHTML=h.map(function(c){return '<button class="chip'+(c===cat?' on':'')+'" data-c="'+c+'">'+c+'</button>'}).join("");
}
function menu(){
  var q=$("s").value.toLowerCase(),out="";
  MENU.forEach(function(m){
    if(cat!=="All"&&cat!==m.c)return;
    var items=m.i.filter(function(x){return (x.n+x.d).toLowerCase().indexOf(q)>-1});
    if(!items.length)return;
    out+='<section class="cat"><h2>'+m.c+'</h2><div class="grid">'+items.map(function(x){
      return '<article class="card"><div class="ph"><img src="'+x.img+'" alt="'+x.n+'" loading="lazy" data-e="'+x.e+'"></div><div class="bd"><h3>'+x.n+'</h3><p>'+x.d+'</p><div class="row"><span class="price">'+fmt(x.p)+'</span><button class="add" data-n="'+x.n+'">Add +</button></div></div></article>';
    }).join("")+'</div></section>';
  });
  $("menu").innerHTML=out||"<p style='padding:20px'>No meals found.</p>";
}
function products(){
  $("svcProducts").innerHTML=MENU.map(function(m){
    return '<h3 style="margin:18px 0 10px">'+m.c+'</h3><div class="grid">'+m.i.map(function(x){
      return '<article class="card"><div class="ph"><img src="'+x.img+'" alt="'+x.n+'" loading="lazy" data-e="'+x.e+'"></div><div class="bd"><h3>'+x.n+'</h3><p>'+x.d+'</p><div class="row"><span class="price">'+fmt(x.p)+'</span><button class="add" data-n="'+x.n+'">Add +</button></div></div></article>';
    }).join("")+'</div>';
  }).join("");
}
function find(n){var r;MENU.forEach(function(m){m.i.forEach(function(x){if(x.n===n)r=x})});return r}

/* ---------- CART ---------- */
function draw(){
  var keys=Object.keys(cart),t=0,c=0;
  $("ci").innerHTML=keys.length?keys.map(function(k){
    var it=find(k),q=cart[k];t+=it.p*q;c+=q;
    return '<div class="ci"><div><b>'+k+'</b><br><small>'+fmt(it.p)+'</small></div><div class="qty"><button data-d="-1" data-k="'+k+'">−</button> '+q+' <button data-d="1" data-k="'+k+'">+</button></div></div>';
  }).join(""):"<p style='color:#7a6a60'>Your cart is empty.</p>";
  $("tt").textContent=fmt(t);$("cc").textContent=c;
}
function openCart(o){$("dr").classList.toggle("on",o);$("ov").classList.toggle("on",o)}

document.addEventListener("click",function(e){
  var t=e.target;
  if(t.dataset.c){cat=t.dataset.c;chips();menu()}
  if(t.classList.contains("add")){cart[t.dataset.n]=(cart[t.dataset.n]||0)+1;draw()}
  if(t.dataset.d){var k=t.dataset.k;cart[k]+=+t.dataset.d;if(cart[k]<=0)delete cart[k];draw()}
  if(t.dataset.m){mode=t.dataset.m;document.querySelectorAll(".seg button").forEach(function(b){b.classList.toggle("on",b===t)});$("ad").style.display=mode==="Delivery"?"":"none"}
});
$("s").addEventListener("input",menu);
$("cb").onclick=function(){openCart(true)};
$("cx").onclick=$("ov").onclick=function(){openCart(false)};
$("hb").onclick=function(){var m=$("menu");m.scrollIntoView({behavior:"smooth"})};

$("wa").onclick=function(){
  var keys=Object.keys(cart),n=$("nm").value.trim(),p=$("ph").value.trim(),a=$("ad").value.trim();
  if(!keys.length)return $("er").textContent="Add at least one item.";
  if(!n||!p)return $("er").textContent="Please enter your name and phone number.";
  if(mode==="Delivery"&&!a)return $("er").textContent="Please enter your delivery address.";
  $("er").textContent="";
  var t=0,lines=keys.map(function(k){var it=find(k);t+=it.p*cart[k];return "• "+cart[k]+" x "+k+" – "+fmt(it.p*cart[k])}).join("\n");
  var msg="New order – Ember & Grill\n\n"+lines+"\n\nTotal: "+fmt(t)+"\nType: "+mode+"\nName: "+n+"\nPhone: "+p+(mode==="Delivery"?"\nAddress: "+a:"")+($("nt").value?"\nNotes: "+$("nt").value:"");
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
};

/* ---------- CONTACT FORM -> WhatsApp ---------- */
$("cs").onclick=function(){
  var msg="Message from website\nName: "+$("cn").value+"\nEmail: "+$("cm").value+"\n\n"+$("ct").value;
  window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank");
};

/* ---------- IMAGE FALLBACK (broken/offline images) ---------- */
document.addEventListener("error",function(e){
  var im=e.target;
  if(im.tagName!=="IMG"||im.dataset.failed)return;
  im.dataset.failed=1;
  var emoji=im.dataset.e||"🍔";
  im.src="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#f3e6d9"/><text x="200" y="175" font-size="90" text-anchor="middle">'+emoji+'</text></svg>');
},true);

/* ---------- HAMBURGER + PAGE ROUTING ---------- */
var bg=$("bg"),nav=$("nav");
function closeNav(){nav.classList.remove("open");bg.classList.remove("open");bg.setAttribute("aria-expanded","false")}
bg.onclick=function(){var o=nav.classList.toggle("open");bg.classList.toggle("open",o);bg.setAttribute("aria-expanded",o)};
function route(){
  var p=(location.hash||"#home").slice(1);
  if(["home","about","services","contact"].indexOf(p)<0)p="home";
  document.body.dataset.page=p;
  document.querySelectorAll("nav.links a").forEach(function(a){a.classList.toggle("on",a.dataset.p===p)});
  closeNav();window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
$("yr").textContent=new Date().getFullYear();
chips();menu();products();draw();route();