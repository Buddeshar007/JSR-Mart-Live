let PRODUCTS = [], currentCat = "All", cart = [];
const API = "https://onrender.com";

const FALLBACK_PRODUCTS = [
  { id: 1, name: "Samsung Galaxy M17e 5G (8GB/128GB)", cat: "Mobiles", price: 16199, mrp: 21999, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
  { id: 2, name: "OnePlus Nord CE 4 Lite 5G", cat: "Mobiles", price: 19999, mrp: 24999, img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500" },
  { id: 3, name: "Redmi Note 13 5G (128GB)", cat: "Mobiles", price: 15499, mrp: 20999, img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500" },
  { id: 4, name: "HP 15s Core i5 12th Gen Laptop", cat: "Electronics", price: 46990, mrp: 58990, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
  { id: 5, name: "boAt Airdopes 141 ANC Earbuds", cat: "Electronics", price: 1299, mrp: 3490, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500" },
  { id: 6, name: "Sony WH-CH520 Wireless Headphones", cat: "Electronics", price: 3990, mrp: 5990, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
  { id: 7, name: "Noise Pulse 2 Max Smart Watch", cat: "Electronics", price: 1499, mrp: 4999, img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500" },
  { id: 8, name: "LG 7 Kg Front Load Washing Machine", cat: "Appliances", price: 34990, mrp: 34990, img: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500" },
  { id: 9, name: "Bajaj Rex 500W Mixer Grinder 3 Jars", cat: "Appliances", price: 2199, mrp: 3999, img: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500" },
  { id: 10, name: "Philips Heavyweight Dry Iron", cat: "Appliances", price: 899, mrp: 1495, img: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500" },
  { id: 11, name: "Pigeon Handy Vegetable Chopper", cat: "Home", price: 169, mrp: 495, img: "https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=500" },
  { id: 12, name: "Men Cotton Regular Fit T-Shirt", cat: "Fashion", price: 349, mrp: 899, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { id: 13, name: "Campus Men Running Sports Shoes", cat: "Fashion", price: 999, mrp: 1999, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
  { id: 14, name: "Happilo California Almonds 500g", cat: "Groceries", price: 399, mrp: 699, img: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=500" },
  { id: 15, name: "Surf Excel Matic Liquid 2 Litre", cat: "Daily Needs", price: 389, mrp: 480, img: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=500" }
];


const FALLBACK_PRODUCTS = [
  { id: 1, name: "Samsung Galaxy M17e 5G (8GB/128GB)", cat: "Mobiles", price: 16199, mrp: 21999, img: "https://media-amazon.com" },
  { id: 2, name: "OnePlus Nord CE 4 Lite 5G", cat: "Mobiles", price: 19999, mrp: 24999, img: "https://media-amazon.com" },
  { id: 3, name: "Redmi Note 13 5G (128GB)", cat: "Mobiles", price: 15499, mrp: 20999, img: "https://media-amazon.com" },
  { id: 4, name: "HP 15s Core i5 12th Gen Laptop", cat: "Electronics", price: 46990, mrp: 58990, img: "https://media-amazon.com" },
  { id: 5, name: "boAt Airdopes 141 ANC Earbuds", cat: "Electronics", price: 1299, mrp: 3490, img: "https://media-amazon.com" },
  { id: 6, name: "Sony WH-CH520 Wireless Headphones", cat: "Electronics", price: 3990, mrp: 5990, img: "https://media-amazon.com" },
  { id: 7, name: "Noise Pulse 2 Max Smart Watch", cat: "Electronics", price: 1499, mrp: 4999, img: "https://media-amazon.com" },
  { id: 8, name: "LG 7 Kg Front Load Washing Machine", cat: "Appliances", price: 25990, mrp: 34990, img: "https://media-amazon.com" },
  { id: 9, name: "Bajaj Rex 500W Mixer Grinder 3 Jars", cat: "Appliances", price: 2199, mrp: 3999, img: "https://media-amazon.com" },
  { id: 10, name: "Philips Heavyweight Dry Iron", cat: "Appliances", price: 899, mrp: 1495, img: "https://media-amazon.com" },
  { id: 11, name: "Pigeon Handy Vegetable Chopper", cat: "Home", price: 169, mrp: 495, img: "https://media-amazon.com" },
  { id: 12, name: "Men Cotton Regular Fit T-Shirt", cat: "Fashion", price: 349, mrp: 899, img: "https://media-amazon.com" },
  { id: 13, name: "Campus Men Running Sports Shoes", cat: "Fashion", price: 999, mrp: 1999, img: "https://media-amazon.com" },
  { id: 14, name: "Happilo California Almonds 500g", cat: "Groceries", price: 399, mrp: 699, img: "https://media-amazon.com" },
  { id: 15, name: "Surf Excel Matic Liquid 2 Litre", cat: "Daily Needs", price: 389, mrp: 480, img: "https://media-amazon.com" }
];

function getImgUrl(p) {
  if (p.imageUrl && p.imageUrl.startsWith("http")) return p.imageUrl;
  if (p.image && p.image.startsWith("http")) return p.image;
  if (p.img && p.img.startsWith("http")) return p.img;
  return `https://placehold.co{encodeURIComponent(p.name || p.title || "JSR Mart")}`;
}

async function loadBackend() {
  try {
    const r = await fetch(API);
    if (!r.ok) throw 0;
    const d = await r.json();
    if (!d || !d.length) throw 0;
    PRODUCTS = d.map((p, i) => ({
      id: p.id || i + 1,
      name: p.name || p.title || "Product",
      cat: p.category || "Mobiles",
      price: p.price || 999,
      mrp: p.mrp || Math.round((p.price || 999) * 1.3),
      img: getImgUrl(p)
    }));
  } catch (e) {
    PRODUCTS = FALLBACK_PRODUCTS;
  }
  initPage();
}

function cardHTML(p) {
  const disc = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const safeImg = `https://placehold.co{encodeURIComponent(p.cat)}`;
  return `<div class="card">
    <span class="off-tag">${disc}% OFF</span>
    <img src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='${safeImg}'">
    <h4>${p.name}</h4>
    <div class="price-row">
      <div><b>₹${p.price.toLocaleString()}</b><s>₹${p.mrp.toLocaleString()}</s></div>
      <button class="add-pill" onclick="addToCart(${p.id})">Add</button>
    </div>
  </div>`;
}

function initPage() {
  const cats = [...new Set(PRODUCTS.map(p => p.cat))];
  const tilesData = cats.slice(0, 6).map(c => PRODUCTS.find(p => p.cat === c));

  document.getElementById("heroTiles").innerHTML = tilesData.map(x => {
    const safeImg = `https://placehold.co{encodeURIComponent(x.cat)}`;
    return `<div class="h-tile" onclick="filterCat('${x.cat}')"><h4>${x.cat}</h4><img src="${x.img}" onerror="this.onerror=null;this.src='${safeImg}'"><span>From ₹${x.price}</span></div>`;
  }).join("");

  document.getElementById("promoBanners").innerHTML = tilesData.slice(0, 3).map(b => {
    const safeImg = `https://placehold.co{encodeURIComponent(b.cat)}`;
    return `<div class="p-ban" onclick="filterCat('${b.cat}')"><div><small>BLACK FRIDAY</small><h3>${b.cat} Deals<br>From ₹${b.price}</h3><button>Shop Now</button></div><img src="${b.img}" onerror="this.onerror=null;this.src='${safeImg}'"></div>`;
  }).join("");

  document.getElementById("smartRow").innerHTML = PRODUCTS.slice(0, 8).map(cardHTML).join("");
  document.getElementById("dailyRow").innerHTML = PRODUCTS.slice(-8).map(cardHTML).join("");
  document.getElementById("brandCircles").innerHTML = ["HP", "ONEPLUS", "SAMSUNG", "PORTRONICS", "boAt", "REALME"]
    .map(b => `<div class="b-circ" onclick="filterCat('All')">${b}</div>`).join("");

  document.getElementById("zoneSec").innerHTML = `<div class="zone-group"><h3>Shop By Category Zone</h3><div class="zone-grid">${tilesData.map(p => {
    const safeImg = `https://placehold.co{encodeURIComponent(p.cat)}`;
    return `<div class="z-card" onclick="filterCat('${p.cat}')"><div class="z-img"><img src="${p.img}" onerror="this.onerror=null;this.src='${safeImg}'"></div><span>${p.cat}</span></div>`;
  }).join("")}</div></div>`;

  document.getElementById("megaMenu").innerHTML = cats.map(c => `<div><h4>${c}</h4><p onclick="filterCat('${c}');toggleMega()">All ${c}</p></div>`).join("");
  renderAll();
}

function filterCat(c, b) {
  currentCat = c;
  if (b) {
    document.querySelectorAll("#navRow button").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
  }
  document.getElementById("gridTitle").innerText = c === "All" ? "All Products" : c;
  renderAll();
}

function renderAll() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const s = document.getElementById("sortSel").value;
  let l = PRODUCTS.filter(p => (currentCat === "All" || p.cat === currentCat) && p.name.toLowerCase().includes(q));
  if (s === "low") l.sort((a, b) => a.price - b.price);
  if (s === "high") l.sort((a, b) => b.price - a.price);
  document.getElementById("productGrid").innerHTML = l.map(cardHTML).join("");
}

function addToCart(id) {
  cart.push(PRODUCTS.find(p => p.id === id));
  document.getElementById("cartCount").innerText = cart.length;
}

function toggleMega() { document.getElementById("megaMenu").classList.toggle("open"); }
function openCart() {
  const t = cart.reduce((s, i) => s + i.price, 0);
  document.getElementById("cartTotal").innerText = "₹" + t.toLocaleString();
  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map((c, idx) => `<div class="c-item"><span>${c.name}</span><b>₹${c.price}</b><button onclick="cart.splice(${idx},1);openCart();document.getElementById('cartCount').innerText=cart.length">✕</button></div>`).join("")
    : "<p style='padding:20px;text-align:center;color:#777'>Aapka cart khaali hai</p>";
  document.getElementById("cartModal").classList.add("open");
}
function openAuth() { document.getElementById("authModal").classList.add("open"); }
function closeModals() { document.querySelectorAll(".modal-bg").forEach(m => m.classList.remove("open")); }
async function placeOrder() {
  if (!cart.length) return alert("Cart khaali hai!");
  try {
await fetch("https://onrender.com", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart, total: cart.reduce((s, i) => s + i.price, 0) })
    });
  } catch (e) {}
  alert("Order Placed Successfully!");
  cart = [];
  document.getElementById("cartCount").innerText = "0";
  closeModals();
}

loadBackend();
