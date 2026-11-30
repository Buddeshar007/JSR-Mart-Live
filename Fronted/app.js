let PRODUCTS = [], currentCat = "All", cart = [];
const API = "https://jsr-mart.onrender.com";
const WHATSAPP_NUMBER = "9122068042"; // <-- YAHAN APNA NUMBER DAAL, jaise 918234567890
let appliedCoupon = "";

const FALLBACK_PRODUCTS = [
  { id: 1, name: "Samsung Galaxy M17e 5G (8GB/128GB)", cat: "Mobiles", price: 16199, mrp: 21999, stock: 10, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
  { id: 2, name: "OnePlus Nord CE 4 Lite 5G", cat: "Mobiles", price: 19999, mrp: 24999, stock: 10, img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500" },
  { id: 3, name: "Redmi Note 13 5G (128GB)", cat: "Mobiles", price: 15499, mrp: 20999, stock: 10, img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500" },
  { id: 4, name: "HP 15s Core i5 12th Gen Laptop", cat: "Electronics", price: 46990, mrp: 58990, stock: 5, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { id: 5, name: "boAt Airdopes 141 ANC Earbuds", cat: "Electronics", price: 1299, mrp: 3490, stock: 20, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500" },
  { id: 6, name: "Sony WH-CH520 Wireless Headphones", cat: "Electronics", price: 3990, mrp: 5990, stock: 10, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 7, name: "Noise Pulse 2 Max Smart Watch", cat: "Electronics", price: 1499, mrp: 4999, stock: 15, img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500" },
  { id: 8, name: "LG 7 Kg Front Load Washing Machine", cat: "Appliances", price: 34990, mrp: 34990, stock: 3, img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500" },
  { id: 9, name: "Bajaj Rex 500W Mixer Grinder 3 Jars", cat: "Appliances", price: 2199, mrp: 3999, stock: 10, img: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500" },
  { id: 10, name: "Philips Heavyweight Dry Iron", cat: "Appliances", price: 899, mrp: 1495, stock: 10, img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500" },
  { id: 11, name: "Pigeon Handy Vegetable Chopper", cat: "Home", price: 169, mrp: 495, stock: 30, img: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=500" },
  { id: 12, name: "Men Cotton Regular Fit T-Shirt", cat: "Fashion", price: 349, mrp: 899, stock: 25, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { id: 13, name: "Campus Men Running Sports Shoes", cat: "Fashion", price: 999, mrp: 1999, stock: 12, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 14, name: "Happilo California Almonds 500g", cat: "Groceries", price: 399, mrp: 699, stock: 40, img: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500" },
  { id: 15, name: "Surf Excel Matic Liquid 2 Litre", cat: "Daily Needs", price: 389, mrp: 480, stock: 20, img: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500" }
];

function getImgUrl(p) {
  if (p.imageUrl && p.imageUrl.startsWith("http")) return p.imageUrl;
  if (p.image && p.image.startsWith("http")) return p.image;
  if (p.img && p.img.startsWith("http")) return p.img;
  return "https://placehold.co/600x400?text=" + encodeURIComponent(p.name || p.title || "JSR Mart");
}

async function loadBackend() {
  try {
    const r = await fetch(API);
    if (!r.ok) throw 0;
    const d = await r.json();
    if (!d || !d.length) throw 0;
    PRODUCTS = d.map((p, i) => ({
      id: p.id || p._id || i + 1,
      name: p.name || p.title || "Product",
      cat: p.category || p.cat || "Mobiles",
      price: Number(p.price) || 999,
      mrp: Number(p.mrp) || Math.round((Number(p.price) || 999) * 1.3),
      stock: p.stock === undefined ? 10 : Number(p.stock),
      img: getImgUrl(p)
    }));
  } catch (e) {
    PRODUCTS = FALLBACK_PRODUCTS;
  }
  initPage();
}

function cardHTML(p) {
  const disc = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;
  const safeImg = "https://placehold.co/600x400?text=" + encodeURIComponent(p.cat);
  const out = p.stock <= 0;
  return `<div class="card ${out ? 'out-of-stock' : ''}">
    ${disc ? `<span class="off-tag">${disc}% OFF</span>` : ""}
    ${out ? `<span class="off-tag" style="background:#333">OUT OF STOCK</span>` : ""}
    <img src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='${safeImg}'">
    <h4>${p.name}</h4>
    <div class="price-row">
      <div><b>₹${p.price.toLocaleString()}</b><s>₹${p.mrp.toLocaleString()}</s></div>
      <button class="add-pill" ${out ? 'disabled style="background:#999"' : ''} onclick="addToCart('${p.id}')">${out ? 'Sold Out' : 'Add'}</button>
    </div>
  </div>`;
}

function initPage() {
  const cats = [...new Set(PRODUCTS.map(p => p.cat))];
  const tilesData = cats.slice(0, 6).map(c => PRODUCTS.find(p => p.cat === c)).filter(Boolean);

  const heroEl = document.getElementById("heroTiles");
  if (heroEl) heroEl.innerHTML = tilesData.map(x => {
    const safeImg = "https://placehold.co/600x400?text=" + encodeURIComponent(x.cat);
    return `<div class="h-tile" onclick="filterCat('${x.cat}')"><h4>${x.cat}</h4><img src="${x.img}" onerror="this.onerror=null;this.src='${safeImg}'"><span>From ₹${x.price}</span></div>`;
  }).join("");

  const promoEl = document.getElementById("promoBanners");
  if (promoEl) promoEl.innerHTML = tilesData.slice(0, 3).map(b => {
    const safeImg = "https://placehold.co/600x400?text=" + encodeURIComponent(b.cat);
    return `<div class="p-ban" onclick="filterCat('${b.cat}')"><div><small>BLACK FRIDAY</small><h3>${b.cat} Deals<br>From ₹${b.price}</h3><button>Shop Now</button></div><img src="${b.img}" onerror="this.onerror=null;this.src='${safeImg}'"></div>`;
  }).join("");

  const smartEl = document.getElementById("smartRow");
  if (smartEl) smartEl.innerHTML = PRODUCTS.slice(0, 8).map(cardHTML).join("");
  const dailyEl = document.getElementById("dailyRow");
  if (dailyEl) dailyEl.innerHTML = PRODUCTS.slice(-8).map(cardHTML).join("");
  const brandEl = document.getElementById("brandCircles");
  if (brandEl) brandEl.innerHTML = ["HP", "ONEPLUS", "SAMSUNG", "PORTRONICS", "boAt", "REALME"]
    .map(b => `<div class="b-circ" onclick="filterCat('All')">${b}</div>`).join("");

  const zoneEl = document.getElementById("zoneSec");
  if (zoneEl) zoneEl.innerHTML = `<div class="zone-group"><h3>Shop By Category Zone</h3><div class="zone-grid">${tilesData.map(p => {
    const safeImg = "https://placehold.co/600x400?text=" + encodeURIComponent(p.cat);
    return `<div class="z-card" onclick="filterCat('${p.cat}')"><div class="z-img"><img src="${p.img}" onerror="this.onerror=null;this.src='${safeImg}'"></div><span>${p.cat}</span></div>`;
  }).join("")}</div></div>`;

  const megaEl = document.getElementById("megaMenu");
  if (megaEl) megaEl.innerHTML = cats.map(c => `<div><h4>${c}</h4><p onclick="filterCat('${c}');toggleMega()">All ${c}</p></div>`).join("");
  renderAll();
  updateCartCount();
}

function filterCat(c, b) {
  currentCat = c;
  if (b) {
    document.querySelectorAll("#navRow button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
  }
  const t = document.getElementById("gridTitle");
  if (t) t.innerText = c === "All" ? "All Products" : c;
  renderAll();
  const sec = document.getElementById("dealsSec");
  if (sec) sec.scrollIntoView({ behavior: "smooth" });
}

function renderAll() {
  const q = (document.getElementById("searchInput")?.value || "").toLowerCase();
  const s = document.getElementById("sortSel")?.value || "featured";
  let l = PRODUCTS.filter(p => (currentCat === "All" || p.cat === currentCat) && p.name.toLowerCase().includes(q));
  if (s === "low") l.sort((a, b) => a.price - b.price);
  if (s === "high") l.sort((a, b) => b.price - a.price);
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = l.length ? l.map(cardHTML).join("") : "<p style='padding:30px;text-align:center'>Koi product nahi mila. Dusra naam try karo.</p>";
}

// --- CART WITH QTY ---
function addToCart(id) {
  const p = PRODUCTS.find(x => String(x.id) === String(id));
  if (!p) return;
  if (p.stock <= 0) return alert("Ye product Out of Stock hai!");
  const found = cart.find(c => String(c.id) === String(id));
  if (found) {
    if (found.qty >= p.stock) return alert("Sirf " + p.stock + " piece stock me hai!");
    found.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  updateCartCount();
  // chhota toast
  const t = document.createElement("div");
  t.textContent = "✓ " + p.name.slice(0, 25) + " added";
  t.style.cssText = "position:fixed;bottom:80px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:10px 18px;border-radius:20px;z-index:9999;font-size:14px";
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1500);
}

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el) el.innerText = cart.reduce((s, i) => s + i.qty, 0);
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartCount();
  openCart();
}

function removeFromCart(idx) {
  cart.splice(idx, 1);
  updateCartCount();
  openCart();
}

function getTotals() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = appliedCoupon === "JSR10" ? Math.round(total * 0.10) : 0;
  const delivery = total - discount >= 999 || total === 0 ? 0 : 49;
  return { total, discount, delivery, payable: total - discount + delivery };
}

function applyCoupon() {
  const val = (document.getElementById("couponInput")?.value || "").trim().toUpperCase();
  if (val === "JSR10") {
    appliedCoupon = "JSR10";
    alert("✅ JSR10 lag gaya! 10% OFF");
  } else if (val === "") {
    appliedCoupon = "";
  } else {
    appliedCoupon = "";
    alert("❌ Galat coupon code hai");
  }
  openCart();
}

function toggleMega() { document.getElementById("megaMenu")?.classList.toggle("open"); }

function openCart() {
  const { total, discount, delivery, payable } = getTotals();
  const totalEl = document.getElementById("cartTotal");
  if (totalEl) totalEl.innerText = "₹" + payable.toLocaleString();
  const itemsEl = document.getElementById("cartItems");
  if (itemsEl) itemsEl.innerHTML = cart.length
    ? cart.map((c, idx) => `<div class="c-item" style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #eee">
      <span style="flex:1">${c.name}<br><small>₹${c.price} x ${c.qty}</small></span>
      <span><button onclick="changeQty(${idx},-1)">-</button> <b>${c.qty}</b> <button onclick="changeQty(${idx},1)">+</button></span>
      <b>₹${(c.price * c.qty).toLocaleString()}</b>
      <button onclick="removeFromCart(${idx})">✕</button></div>`).join("")
      + `<div style="padding:12px 0;display:flex;gap:8px"><input id="couponInput" placeholder="Coupon: JSR10" value="${appliedCoupon}" style="flex:1;padding:8px;border:1px solid #ddd;border-radius:8px"><button onclick="applyCoupon()" style="padding:8px 14px;border-radius:8px;background:#111;color:#fff">Apply</button></div>`
      + `<div style="font-size:14px;line-height:1.8"><div style="display:flex;justify-content:space-between"><span>Total</span><span>₹${total.toLocaleString()}</span></div>`
      + (discount ? `<div style="display:flex;justify-content:space-between;color:green"><span>JSR10 Discount (-10%)</span><span>-₹${discount.toLocaleString()}</span></div>` : "")
      + `<div style="display:flex;justify-content:space-between"><span>Delivery</span><span>${delivery === 0 ? 'FREE' : '₹' + delivery}</span></div></div>`
    : "<p style='padding:20px;text-align:center;color:#777'>Aapka cart khaali hai</p>";
  document.getElementById("cartModal")?.classList.add("open");
}

function toggleCartDrawer() { openCart(); }
function openAuth() { document.getElementById("authModal")?.classList.add("open"); }
function closeModals() { document.querySelectorAll(".modal-bg").forEach(m => m.classList.remove("open")); }

function doLogin() {
  const email = document.getElementById("loginEmail")?.value.trim();
  const pass = document.getElementById("loginPass")?.value.trim();
  if (!email || !pass || pass.length < 4) return alert("Email aur 4 akshar ka password daalo");
  localStorage.setItem("jsr_user", email);
  const btn = document.getElementById("authBtn");
  if (btn) btn.innerText = "👤 " + email.split("@")[0];
  alert("Welcome " + email.split("@")[0] + "!");
  closeModals();
}

function openOrders() {
  const orders = JSON.parse(localStorage.getItem("jsr_orders") || "[]");
  const el = document.getElementById("ordersList");
  if (el) el.innerHTML = orders.length
    ? orders.map((o, i) => `<div style="border:1px solid #eee;border-radius:10px;padding:12px;margin-bottom:10px"><b>Order #${orders.length - i}</b> • ${o.date}<br><small>${o.items.map(x => x.name + " x" + x.qty).join(", ")}</small><br><b>Total: ₹${o.payable.toLocaleString()}</b> • <span style="color:green">${o.status}</span></div>`).join("")
    : "<p style='padding:20px;text-align:center'>Abhi koi order nahi hai</p>";
  document.getElementById("ordersModal")?.classList.add("open");
}

async function placeOrder() {
  if (!cart.length) return alert("Cart khaali hai!");
  const { total, discount, delivery, payable } = getTotals();
  const name = prompt("Apna Naam daalo:") || "Customer";
  const address = prompt("Delivery Address (Pardih / Jamshedpur):") || "Pardih, Jharkhand 832401";

  const orderText = `*🛍️ NEW ORDER - JSR MART*%0A%0A` +
    `👤 *Naam:* ${encodeURIComponent(name)}%0A` +
    `📍 *Address:* ${encodeURIComponent(address)}%0A` +
    `----------------%0A` +
    cart.map(c => `• ${encodeURIComponent(c.name)} x ${c.qty} = ₹${(c.price * c.qty).toLocaleString()}`).join("%0A") +
    `%0A----------------%0A` +
    `Total: ₹${total.toLocaleString()}%0A` +
    (discount ? `Discount (JSR10): -₹${discount.toLocaleString()}%0A` : "") +
    `Delivery: ${delivery === 0 ? 'FREE' : '₹' + delivery}%0A` +
    `*Payable: ₹${payable.toLocaleString()}*`;

  // 1. Backend me bhi save karo
  try {
    await fetch(API + "/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart, total, discount, delivery, payable, name, address })
    });
  } catch (e) {}

  // 2. Local My Orders me save karo
  const orders = JSON.parse(localStorage.getItem("jsr_orders") || "[]");
  orders.unshift({ items: cart, total, discount, delivery, payable, name, address, date: new Date().toLocaleString("en-IN"), status: "Placed - WhatsApp pe bheja gaya" });
  localStorage.setItem("jsr_orders", JSON.stringify(orders));

  // 3. WhatsApp kholo
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${orderText}`, "_blank");

  cart = [];
  appliedCoupon = "";
  updateCartCount();
  closeModals();
  alert("✅ Order WhatsApp pe bhej diya! Hum call karke confirm karenge.");
}

loadBackend();