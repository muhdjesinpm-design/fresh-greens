const products = [
  {id:1,name:"Fresh Bananas",category:"Fruits",price:45,emoji:"🍌"},
  {id:2,name:"Red Apples",category:"Fruits",price:160,emoji:"🍎"},
  {id:3,name:"Tomatoes",category:"Vegetables",price:55,emoji:"🍅"},
  {id:4,name:"Fresh Spinach",category:"Vegetables",price:35,emoji:"🥬"},
  {id:5,name:"Full Cream Milk",category:"Dairy",price:68,emoji:"🥛"},
  {id:6,name:"Farm Eggs",category:"Dairy",price:92,emoji:"🥚"},
  {id:7,name:"Brown Bread",category:"Bakery",price:48,emoji:"🍞"},
  {id:8,name:"Croissant Pack",category:"Bakery",price:140,emoji:"🥐"},
  {id:9,name:"Basmati Rice",category:"Pantry",price:210,emoji:"🍚"},
  {id:10,name:"Pasta",category:"Pantry",price:95,emoji:"🍝"},
  {id:11,name:"Potato Chips",category:"Snacks",price:55,emoji:"🥔"},
  {id:12,name:"Dark Chocolate",category:"Snacks",price:120,emoji:"🍫"}
];

let cart = JSON.parse(localStorage.getItem("neonCart") || "[]");
let orders = JSON.parse(localStorage.getItem("neonOrders") || "[]");
let user = JSON.parse(localStorage.getItem("neonUser") || "null");
let authMode = "signin";

function money(n){return "₹"+n.toLocaleString("en-IN")}
function save(){localStorage.setItem("neonCart",JSON.stringify(cart));localStorage.setItem("neonOrders",JSON.stringify(orders));}
function renderProducts(){
  const q=document.getElementById("search").value.toLowerCase();
  const cat=document.getElementById("category").value;
  const list=products.filter(p=>(cat==="all"||p.category===cat)&&p.name.toLowerCase().includes(q));
  document.getElementById("productGrid").innerHTML=list.map(p=>`
    <article class="product">
      <div class="product-img">${p.emoji}</div>
      <div class="product-body">
        <div class="category">${p.category}</div><h3>${p.name}</h3>
        <div class="product-row"><span class="product-price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">+ Add</button></div>
      </div>
    </article>`).join("") || '<p class="muted">No products found.</p>';
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);
  if(item)item.qty++; else cart.push({id,qty:1});
  save();renderCart();toast("Added to cart");
}
function changeQty(id,d){
  const item=cart.find(x=>x.id===id); if(!item)return;
  item.qty+=d;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);
  save();renderCart();
}
function renderCart(){
  const box=document.getElementById("cartItems");
  document.getElementById("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  if(!cart.length){box.innerHTML='<p class="muted">Your cart is empty.</p>';document.getElementById("cartTotal").textContent="₹0";return}
  let total=0;
  box.innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);total+=p.price*x.qty;return `
    <div class="cart-item"><div class="cart-icon">${p.emoji}</div><div class="cart-info"><strong>${p.name}</strong><span class="muted">${money(p.price)} each</span><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${p.id},1)">+</button></div></div><b>${money(p.price*x.qty)}</b></div>`}).join("");
  document.getElementById("cartTotal").textContent=money(total);
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.remove("hidden");renderCart()}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.add("hidden")}
function checkout(){
  if(!cart.length)return toast("Your cart is empty");
  if(!user){closeCart();openAuth("signin");document.getElementById("authMessage").textContent="Sign in before checkout.";return}
  const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);
  orders.unshift({id:"NC"+Date.now().toString().slice(-6),date:new Date().toLocaleDateString("en-IN"),total,status:"Confirmed"});
  cart=[];save();renderCart();closeCart();renderDashboard();toast("Order placed successfully!");
}
function openAuth(mode){authMode=mode;document.getElementById("authModal").classList.remove("hidden");switchAuth(mode)}
function closeModal(id){document.getElementById(id).classList.add("hidden")}
function switchAuth(mode){
  authMode=mode;
  document.getElementById("signinTab").classList.toggle("active",mode==="signin");
  document.getElementById("signupTab").classList.toggle("active",mode==="signup");
  document.getElementById("nameLabel").classList.toggle("hidden",mode!=="signup");
  document.getElementById("authTitle").textContent=mode==="signin"?"Welcome back":"Create your account";
  document.getElementById("authSub").textContent=mode==="signin"?"Sign in to manage your orders.":"Create a demo account to start shopping.";
  document.getElementById("authSubmit").textContent=mode==="signin"?"Sign in":"Sign up";
  document.getElementById("authMessage").textContent="";
}
function handleAuth(e){
  e.preventDefault();
  const email=document.getElementById("email").value.trim();
  const password=document.getElementById("password").value;
  const name=document.getElementById("name").value.trim() || email.split("@")[0];
  if(authMode==="signup"){
    user={name,email,password};localStorage.setItem("neonUser",JSON.stringify(user));
    document.getElementById("authMessage").textContent="Account created. You're signed in.";
  }else{
    const stored=JSON.parse(localStorage.getItem("neonUser")||"null");
    if(!stored || stored.email!==email || stored.password!==password){document.getElementById("authMessage").textContent="Demo account not found or password is incorrect. Sign up first.";return}
    user=stored;document.getElementById("authMessage").textContent="Signed in successfully.";
  }
  renderDashboard();setTimeout(()=>closeModal("authModal"),500);
}
function renderDashboard(){
  document.getElementById("userBadge").textContent=user?`Hi, ${user.name}`:"Guest";
  document.getElementById("orderStat").textContent=orders.length;
  document.getElementById("spentStat").textContent=money(orders.reduce((s,o)=>s+o.total,0));
  const list=document.getElementById("ordersList");
  list.innerHTML=orders.length?orders.slice(0,5).map(o=>`<div class="order"><div><strong>#${o.id}</strong><div class="muted">${o.date}</div></div><div><strong>${money(o.total)}</strong><div class="status">${o.status}</div></div></div>`).join(""):'<p class="muted">No orders yet. Add products to your cart and checkout.</p>';
}
function loadDemoOrder(){
  if(!user){openAuth("signup");return}
  orders.unshift({id:"DEMO01",date:new Date().toLocaleDateString("en-IN"),total:499,status:"Delivered"});
  save();renderDashboard();toast("Demo order added");
}
function toast(msg){
  let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";t.style.cssText="position:fixed;z-index:100;bottom:25px;left:50%;transform:translateX(-50%);background:#7cff00;color:#071007;padding:12px 18px;border-radius:9px;font-weight:800;box-shadow:0 0 25px #7cff0055";document.body.appendChild(t)}
  t.textContent=msg;t.style.display="block";clearTimeout(window.__toast);window.__toast=setTimeout(()=>t.style.display="none",1800);
}
renderProducts();renderCart();renderDashboard();