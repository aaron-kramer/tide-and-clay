// ============================
//  PRODUCTS DATA
// ============================
const products = [
  {
    id: 1,
    name: "Big Sur Vase",
    category: "pottery",
    price: 145,
    desc: "Tall stoneware vase with a matte sea-foam glaze. Holds dried pampas like a dream.",
    colors: ["#6ba5bc", "#a8d4e6", "#3d7d9a"],
    shape: "vase",
  },
  {
    id: 2,
    name: "Sunset Set — Mugs (Set of 2)",
    category: "pottery",
    price: 98,
    desc: "Handthrown mugs glazed in terracotta and burnt orange. Every morning deserves these.",
    colors: ["#c4845a", "#d9a87a", "#a0623f"],
    shape: "mug",
  },
  {
    id: 3,
    name: "Pacific Swell No. 4",
    category: "painting",
    price: 320,
    desc: "Oil on canvas. 18\" × 24\". The last wave of the day, painted from memory.",
    colors: ["#3d7d9a", "#1a4f6a", "#6ba5bc", "#e8dbc8"],
    shape: "canvas",
  },
  {
    id: 4,
    name: "Low Tide Bowl",
    category: "pottery",
    price: 85,
    desc: "Wide, shallow serving bowl with a sandy speckled glaze. For fruit, for keys, for whatever.",
    colors: ["#e8dbc8", "#c4a882", "#a0623f"],
    shape: "bowl",
  },
  {
    id: 5,
    name: "Kelp Study",
    category: "painting",
    price: 240,
    desc: "Gouache on paper. 12\" × 16\". Framed. Seaweed has never looked so good on a wall.",
    colors: ["#7a9e8e", "#3d5e53", "#c4d4cb"],
    shape: "canvas",
  },
  {
    id: 6,
    name: "Beeswax Candle — Salt + Driftwood",
    category: "home",
    price: 38,
    desc: "Hand-poured in a wheel-thrown ceramic vessel. Burns for 40+ hours. Smells like the coast.",
    colors: ["#f2e8c8", "#d4b882", "#a0623f"],
    shape: "candle",
  },
  {
    id: 7,
    name: "Pelican Wall Piece",
    category: "painting",
    price: 180,
    desc: "Acrylic on wood panel. 10\" × 10\". A pelican doing its pelican thing.",
    colors: ["#e8dbc8", "#4a4540", "#6ba5bc"],
    shape: "canvas",
  },
  {
    id: 8,
    name: "Stoneware Planter — Crackle Blue",
    category: "pottery",
    price: 110,
    desc: "Mid-century-ish silhouette with a crackle celadon glaze. Drainage hole included.",
    colors: ["#6ba5bc", "#3d7d9a", "#1a4f6a"],
    shape: "planter",
  },
  {
    id: 9,
    name: "Woven Kelp Trivet",
    category: "home",
    price: 48,
    desc: "Hand-woven from sustainably harvested seagrass. Functional and gorgeous on any table.",
    colors: ["#7a9e8e", "#5a7e70", "#c4a882"],
    shape: "flat",
  },
];

// ============================
//  ARTWORK RENDERER (no images needed)
// ============================
function renderArt(product) {
  const el = document.createElement("div");
  el.className = "product-thumb-art";
  el.style.background = buildGradient(product);

  const inner = buildShapeSVG(product);
  el.appendChild(inner);
  return el;
}

function buildGradient(p) {
  const [c1, c2] = p.colors;
  return `linear-gradient(145deg, ${c1}33 0%, ${c2}55 100%)`;
}

function buildShapeSVG(p) {
  const wrap = document.createElement("div");
  wrap.style.cssText = "display:flex;align-items:center;justify-content:center;width:100%;height:100%;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.style.cssText = "width:70%;height:70%;drop-shadow:0 8px 24px rgba(0,0,0,0.12);";

  const fill  = p.colors[0];
  const fill2 = p.colors[1] || p.colors[0];
  const id    = `g${p.id}`;

  // Gradient def
  const defs = document.createElementNS(svgNS, "defs");
  const grad = document.createElementNS(svgNS, "linearGradient");
  grad.setAttribute("id", id);
  grad.setAttribute("x1", "0%"); grad.setAttribute("y1", "0%");
  grad.setAttribute("x2", "100%"); grad.setAttribute("y2", "100%");
  ["0", "1"].forEach((offset, i) => {
    const stop = document.createElementNS(svgNS, "stop");
    stop.setAttribute("offset", offset === "0" ? "0%" : "100%");
    stop.setAttribute("stop-color", i === 0 ? fill : fill2);
    grad.appendChild(stop);
  });
  defs.appendChild(grad);
  svg.appendChild(defs);

  let shape;
  switch (p.shape) {
    case "vase":
      shape = document.createElementNS(svgNS, "path");
      shape.setAttribute("d", "M38 80 C30 80 25 70 27 60 L30 35 C30 30 36 26 50 26 C64 26 70 30 70 35 L73 60 C75 70 70 80 62 80 Z");
      shape.setAttribute("fill", `url(#${id})`);
      // neck
      const neck = document.createElementNS(svgNS, "ellipse");
      neck.setAttribute("cx", "50"); neck.setAttribute("cy", "26");
      neck.setAttribute("rx", "10"); neck.setAttribute("ry", "5");
      neck.setAttribute("fill", fill2);
      svg.appendChild(neck);
      break;
    case "mug":
      shape = document.createElementNS(svgNS, "path");
      shape.setAttribute("d", "M30 35 L30 72 C30 76 33 78 38 78 L62 78 C67 78 70 76 70 72 L70 35 Z");
      shape.setAttribute("fill", `url(#${id})`);
      // handle
      const handle = document.createElementNS(svgNS, "path");
      handle.setAttribute("d", "M70 45 Q82 45 82 57 Q82 68 70 68");
      handle.setAttribute("fill", "none");
      handle.setAttribute("stroke", fill2);
      handle.setAttribute("stroke-width", "5");
      handle.setAttribute("stroke-linecap", "round");
      svg.appendChild(handle);
      // top rim
      const rim = document.createElementNS(svgNS, "rect");
      rim.setAttribute("x", "30"); rim.setAttribute("y", "33");
      rim.setAttribute("width", "40"); rim.setAttribute("height", "6");
      rim.setAttribute("rx", "2"); rim.setAttribute("fill", fill2);
      svg.appendChild(rim);
      break;
    case "bowl":
      shape = document.createElementNS(svgNS, "path");
      shape.setAttribute("d", "M20 48 Q20 80 50 80 Q80 80 80 48 Z");
      shape.setAttribute("fill", `url(#${id})`);
      // ellipse top
      const bowlTop = document.createElementNS(svgNS, "ellipse");
      bowlTop.setAttribute("cx", "50"); bowlTop.setAttribute("cy", "48");
      bowlTop.setAttribute("rx", "30"); bowlTop.setAttribute("ry", "8");
      bowlTop.setAttribute("fill", fill2); bowlTop.setAttribute("opacity", "0.6");
      svg.appendChild(bowlTop);
      break;
    case "planter":
      shape = document.createElementNS(svgNS, "path");
      shape.setAttribute("d", "M35 78 L28 38 C27 32 33 27 50 27 C67 27 73 32 72 38 L65 78 Z");
      shape.setAttribute("fill", `url(#${id})`);
      // lip
      const lip = document.createElementNS(svgNS, "ellipse");
      lip.setAttribute("cx", "50"); lip.setAttribute("cy", "27");
      lip.setAttribute("rx", "22"); lip.setAttribute("ry", "6");
      lip.setAttribute("fill", fill2);
      svg.appendChild(lip);
      break;
    case "canvas":
      shape = document.createElementNS(svgNS, "rect");
      shape.setAttribute("x", "18"); shape.setAttribute("y", "20");
      shape.setAttribute("width", "64"); shape.setAttribute("height", "60");
      shape.setAttribute("rx", "3"); shape.setAttribute("fill", `url(#${id})`);
      // wave line
      const wave = document.createElementNS(svgNS, "path");
      wave.setAttribute("d", "M24 55 Q34 45 44 55 Q54 65 64 55 Q74 45 76 50");
      wave.setAttribute("fill", "none");
      wave.setAttribute("stroke", "rgba(255,255,255,0.5)");
      wave.setAttribute("stroke-width", "2.5");
      wave.setAttribute("stroke-linecap", "round");
      svg.appendChild(wave);
      // frame
      shape.setAttribute("stroke", "rgba(255,255,255,0.2)");
      shape.setAttribute("stroke-width", "2");
      break;
    case "candle":
      shape = document.createElementNS(svgNS, "path");
      shape.setAttribute("d", "M35 75 L33 45 C33 40 38 36 50 36 C62 36 67 40 67 45 L65 75 Z");
      shape.setAttribute("fill", `url(#${id})`);
      // flame
      const flame = document.createElementNS(svgNS, "path");
      flame.setAttribute("d", "M50 34 C50 34 44 28 47 22 C47 22 50 27 50 27 C50 27 53 22 56 22 C59 27 56 34 50 34 Z");
      flame.setAttribute("fill", "#f5a623");
      flame.setAttribute("opacity", "0.9");
      svg.appendChild(flame);
      // wick
      const wick = document.createElementNS(svgNS, "line");
      wick.setAttribute("x1", "50"); wick.setAttribute("y1", "36");
      wick.setAttribute("x2", "50"); wick.setAttribute("y2", "30");
      wick.setAttribute("stroke", "#4a4540"); wick.setAttribute("stroke-width", "1.5");
      svg.appendChild(wick);
      break;
    case "flat":
      // Weave pattern
      shape = document.createElementNS(svgNS, "rect");
      shape.setAttribute("x", "15"); shape.setAttribute("y", "30");
      shape.setAttribute("width", "70"); shape.setAttribute("height", "40");
      shape.setAttribute("rx", "20"); shape.setAttribute("fill", `url(#${id})`);
      // weave lines
      for (let i = 0; i < 5; i++) {
        const line = document.createElementNS(svgNS, "line");
        line.setAttribute("x1", "15"); line.setAttribute("y1", String(36 + i * 8));
        line.setAttribute("x2", "85"); line.setAttribute("y2", String(36 + i * 8));
        line.setAttribute("stroke", "rgba(255,255,255,0.3)"); line.setAttribute("stroke-width", "1.5");
        svg.appendChild(line);
      }
      break;
    default:
      shape = document.createElementNS(svgNS, "circle");
      shape.setAttribute("cx", "50"); shape.setAttribute("cy", "50");
      shape.setAttribute("r", "30"); shape.setAttribute("fill", `url(#${id})`);
  }

  svg.insertBefore(shape, svg.childNodes[1] || null);
  wrap.appendChild(svg);
  return wrap;
}

// ============================
//  CART STATE
// ============================
let cart = [];

function addToCart(productId, btn) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  btn.textContent = "Added!";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.classList.remove("added");
  }, 1200);
  renderCart();
  updateCartCount();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  renderCart();
  updateCartCount();
}

function updateCartCount() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  const countEl = document.getElementById("cart-count");
  countEl.textContent = total;
  countEl.classList.toggle("visible", total > 0);
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalEl   = document.getElementById("cart-total");

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    totalEl.textContent = "$0.00";
    return;
  }

  container.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-thumb" style="background:linear-gradient(135deg,${item.colors[0]}55,${item.colors[1] || item.colors[0]}88)"></div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price} × ${item.qty}</div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}">&times;</button>
    `;
    div.querySelector(".cart-item-remove").addEventListener("click", () => removeFromCart(item.id));
    container.appendChild(div);
  });

  totalEl.textContent = "$" + total.toFixed(2);
}

// ============================
//  PRODUCT GRID
// ============================
function buildProductGrid(filter = "all") {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = `product-card${filter !== "all" && p.category !== filter ? " hidden" : ""}`;
    card.dataset.category = p.category;

    const thumb = document.createElement("div");
    thumb.className = "product-thumb";
    thumb.appendChild(renderArt(p));

    const info = document.createElement("div");
    info.className = "product-info";
    info.innerHTML = `
      <div class="product-tag">${p.category}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-desc">${p.desc}</div>
      <div class="product-footer">
        <span class="product-price">$${p.price}</span>
        <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
      </div>
    `;
    info.querySelector(".add-to-cart").addEventListener("click", function () {
      addToCart(p.id, this);
    });

    card.appendChild(thumb);
    card.appendChild(info);
    grid.appendChild(card);
  });
}

// ============================
//  FILTER
// ============================
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

// ============================
//  CART DRAWER
// ============================
const cartDrawer  = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");

document.getElementById("cart-btn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
});
document.getElementById("cart-close").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  alert("Thanks for your order! (Checkout integration coming soon — drop an email to hello@tideandclay.com to complete your purchase.)");
});

// ============================
//  NAV SCROLL
// ============================
window.addEventListener("scroll", () => {
  document.getElementById("nav").classList.toggle("scrolled", window.scrollY > 40);
});

// ============================
//  CONTACT FORM
// ============================
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const success = document.getElementById("form-success");
  success.classList.add("show");
  e.target.reset();
  setTimeout(() => success.classList.remove("show"), 4000);
});

// ============================
//  INIT
// ============================
buildProductGrid();
