let menuList = document.getElementById("menuList");
let btn = document.getElementById("menuToggle");

function toggleMenu() {
    if (!menuList || !btn) return;

    const isOpen = menuList.classList.contains("open");

    if (isOpen) {
        menuList.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<i class="fa fa-bars"></i>';
    } else {
        menuList.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        btn.innerHTML = '<i class="fa fa-times"></i>';
    }
}

window.addEventListener("resize", () => {
    if (menuList && btn && window.innerWidth > 600) {
        menuList.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<i class="fa fa-bars"></i>';
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuList && menuList.classList.contains("open")) {
        menuList.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<i class="fa fa-bars"></i>';
        btn.focus();
    }
});

if (menuList) {
    menuList.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            menuList.classList.remove("open");
            if (btn) {
                btn.setAttribute("aria-expanded", "false");
                btn.innerHTML = '<i class="fa fa-bars"></i>';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('bgVideo');
  const toggleBtn = document.getElementById('toggleBtn');

  if (!video) return;

  // 1. Handle Autoplay Promise (Browsers might block autoplay)
  let playPromise = video.play();

  if (playPromise !== undefined) {
    playPromise.catch(error => {
      console.log("Autoplay was prevented by the browser.", error);
      video.style.display = 'none';
    });
  }

  // 2. Play/Pause Toggle Button
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (video.paused) {
        video.play();
        toggleBtn.textContent = 'Pause Video';
      } else {
        video.pause();
        toggleBtn.textContent = 'Play Video';
      }
    });

    // 3. Optional: Pause video when the user scrolls past it (saves battery/CPU)
    window.addEventListener('scroll', () => {
      const rect = video.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        if (!video.paused) video.pause();
      } else {
        if (video.paused && toggleBtn.textContent === 'Pause Video') {
          video.play();
        }
      }
    });
  }
});


/* =========================================================
   PRODUCT DATA
   ========================================================= */
const PRODUCTS = [
  {
    id: "p1",
    name: "Aurapods Pro — Wireless Earbuds",
    category: "audio",
    categoryLabel: "Headphones & Earbuds",
    description: "Active noise cancellation, 36h battery life and studio-grade sound in a pocketable case.",
    price: 89500,
    oldPrice: 115000,
    rating: 4.7,
    reviews: 1284,
    badge: "hot",
    image: "airpod.jpg",
    imageAlt: "White wireless earbuds resting inside an open charging case on a dark surface"
  },
  {
    id: "p2",
    name: "Pulse X Smartwatch",
    category: "smartwatches",
    categoryLabel: "Smartwatches",
    description: "AMOLED display, SpO₂ & heart-rate tracking, 10-day battery and 100+ workout modes.",
    price: 74900,
    rating: 4.5,
    reviews: 902,
    badge: "new",
    image: "phone13.png",
    imageAlt: "Modern smartwatch with a colorful circular display on a woven strap"
  },
  {
    id: "p3",
    name: "Vortex 7.1 Gaming Headset",
    category: "gaming",
    categoryLabel: "Gaming Gadgets",
    description: "Surround-sound drivers, detachable noise-cancelling mic and memory-foam cushions for long sessions.",
    price: 58000,
    oldPrice: 72000,
    rating: 4.6,
    reviews: 643,
    image: "headset.jpg",
    imageAlt: "Black over-ear gaming headset with RGB lighting accents on a dark background"
  },
  {
    id: "p4",
    name: "VoltCore 20,000mAh Power Bank",
    category: "power",
    categoryLabel: "Power Banks & Chargers",
    description: "65W USB-C PD fast charging — charge a laptop and two phones at the same time.",
    price: 42500,
    rating: 4.8,
    reviews: 2104,
    badge: "hot",
    image: "8cfdc6e42b3f8f29a4a7289c88cd5685.jpg",
    imageAlt: "Slim black power bank with digital battery indicator and USB-C port"
  },
  {
    id: "p5",
    name: "BoomBox Mini Bluetooth Speaker",
    category: "speakers",
    categoryLabel: "Speakers",
    description: "360° sound, IP67 waterproof and 18 hours of playback for adventures anywhere.",
    price: 34900,
    oldPrice: 44000,
    rating: 4.4,
    reviews: 512,
    image: "a480ff3ddacc1468b20fa4f40908ee27.webp@501645392.jpg",
    imageAlt: "Compact cylindrical Bluetooth speaker with fabric mesh in teal colour"
  },
  {
    id: "p6",
    name: "Nexora Z10 Smartphone",
    category: "phones",
    categoryLabel: "Phones",
    description: "6.7\" 120Hz AMOLED, 108MP triple camera, 5000mAh battery and 5G connectivity.",
    price: 489000,
    rating: 4.6,
    reviews: 1876,
    badge: "new",
    image: "phone.jpg",
    imageAlt: "Sleek smartphone with a triple-camera module displayed at an angle on a gradient background"
  },
  {
    id: "p7",
    name: "Stratus 14\" Ultrabook Laptop",
    category: "laptops",
    categoryLabel: "Laptops",
    description: "Intel Core i7, 16GB RAM, 512GB SSD, 2.8K OLED display — all in under 1.3kg.",
    price: 1249000,
    oldPrice: 1399000,
    rating: 4.7,
    reviews: 428,
    image: "laptop.jpg",
    imageAlt: "Silver ultrabook laptop open on a wooden desk showing a colourful desktop wallpaper"
  },
  {
    id: "p8",
    name: "MagSnap 15W Wireless Charger",
    category: "accessories",
    categoryLabel: "Accessories",
    description: "Magnetic alignment, foreign-object detection and LED status ring for effortless charging.",
    price: 18500,
    rating: 4.3,
    reviews: 312,
    image: "phone4.jpg",
    imageAlt: "Round white wireless charging pad with a glowing ring on a minimalist surface"
  },
  {
    id: "p9",
    name: "EchoSphere Smart Speaker",
    category: "smarthome",
    categoryLabel: "Smart Home Devices",
    description: "Voice assistant, multi-room audio and built-in smart-home hub for lights, locks and more.",
    price: 62000,
    rating: 4.5,
    reviews: 745,
    image: "ai.jpg",
    imageAlt: "Cylindrical smart speaker with fabric cover glowing softly from the base"
  },
  {
    id: "p10",
    name: "AirStream ANC Headphones",
    category: "audio",
    categoryLabel: "Headphones & Earbuds",
    description: "Over-ear design, adaptive ANC, 40h battery and hi-res audio for immersive listening.",
    price: 112000,
    oldPrice: 135000,
    rating: 4.8,
    reviews: 1520,
    badge: "hot",
    image: "phone10.jpg",
    imageAlt: "Black over-ear headphones with plush earcups on a soft gradient background"
  },
  {
    id: "p11",
    name: "GamePad X Wireless Controller",
    category: "gaming",
    categoryLabel: "Gaming Gadgets",
    description: "Hall-effect sticks, haptic triggers and 40h playtime for mobile, PC and console.",
    price: 48500,
    rating: 4.4,
    reviews: 389,
    image: "phone6.jpg",
    imageAlt: "Wireless game controller with coloured buttons lying on a dark reflective surface"
  },
  {
    id: "p12",
    name: "GaN 65W Travel Charger",
    category: "power",
    categoryLabel: "Power Banks & Chargers",
    description: "Three ports (2× USB-C, 1× USB-A) in a palm-sized charger — perfect for travel.",
    price: 24900,
    rating: 4.6,
    reviews: 601,
    badge: "new",
    image: "phone8.jpg",
    imageAlt: "Compact white travel charger with three ports and a folded plug"
  }
];

/* =========================================================
   UTILITIES
   ========================================================= */
const naira = (n) => "₦" + n.toLocaleString("en-NG");

function starMarkup(rating) {
  // Build 5 stars with half-star support
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.25 && rating - full < 0.75;
  const rounded = hasHalf ? full + 0.5 : (rating - full >= 0.75 ? full + 1 : full);
  const empty = 5 - Math.ceil(rounded);

  const starFull = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
  const starHalf = '<span class="half" aria-hidden="true"></span>';
  const starEmpty = '<svg viewBox="0 0 24 24" aria-hidden="true" style="color: rgba(255,255,255,0.18)"><path fill="currentColor" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

  return starFull.repeat(full)
       + (hasHalf ? starHalf : "")
       + (rating - full >= 0.75 ? starFull : "")
       + starEmpty.repeat(empty);
}

function ratingText(rating) {
  return `Rated ${rating} out of 5 stars.`;
}

function productCardHTML(p) {
  const badgeHTML = p.badge
    ? `<span class="badge ${p.badge}" aria-label="${p.badge === 'hot' ? 'Hot deal' : 'New arrival'}">${p.badge === 'hot' ? 'Hot' : 'New'}</span>`
    : "";
  const oldPriceHTML = p.oldPrice ? `<span class="price-old" aria-label="Previous price ${naira(p.oldPrice)}">${naira(p.oldPrice)}</span>` : "";

  return `
    <li>
      <article class="product-card" aria-labelledby="name-${p.id}">
        <div class="product-media">
          ${badgeHTML}
          <img src="${p.image}" alt="${p.imageAlt}" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='8cfdc6e42b3f8f29a4a7289c88cd5685.jpg';" />
        </div>
        <div class="product-body">
          <span class="product-category">${p.categoryLabel}</span>
          <h3 class="product-name" id="name-${p.id}">${p.name}</h3>
          <p class="product-desc">${p.description}</p>
          <div class="rating">
            <span class="stars" aria-hidden="true">${starMarkup(p.rating)}</span>
            <span class="sr-only">${ratingText(p.rating)}</span>
            <span class="rating-count" aria-hidden="true">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="price-row">
            <span class="price" aria-label="Price ${naira(p.price)}">${naira(p.price)}</span>
            ${oldPriceHTML}
          </div>
          <div class="product-actions">
            <button class="btn-card" type="button" data-action="cart" data-id="${p.id}" aria-label="Add ${p.name} to cart">Add to Cart</button>
            <button class="btn-card primary" type="button" data-action="buy" data-id="${p.id}" aria-label="Buy ${p.name} now">Buy Now</button>
          </div>
        </div>
      </article>
    </li>
  `;
  }

  /* =========================================================
   RENDER
   ========================================================= */
const grid = document.getElementById("product-grid");
const featuredGrid = document.getElementById("featured-grid");
const bestsellersGrid = document.getElementById("bestsellers-grid");
const resultCount = document.getElementById("result-count");

function renderShop(list = PRODUCTS) {
  if (!grid) return;
  const items = Array.isArray(list) ? list : PRODUCTS;
  grid.innerHTML = items.map(productCardHTML).join("");
  if (resultCount) {
    resultCount.textContent = `Showing ${items.length} product${items.length === 1 ? "" : "s"}`;
  }
}

function renderFeatured() {
  if (!featuredGrid) return;
  const picks = PRODUCTS.filter(p => ["p1","p2","p6","p10"].includes(p.id));
  featuredGrid.innerHTML = picks.map(productCardHTML).join("");
}

function renderBestsellers() {
  if (!bestsellersGrid) return;
  const best = [...PRODUCTS].sort((a,b) => b.reviews - a.reviews).slice(0, 4);
  bestsellersGrid.innerHTML = best.map(productCardHTML).join("");
}

renderShop(PRODUCTS);
renderFeatured();
renderBestsellers();

/* =========================================================
   CATEGORY FILTER
   ========================================================= */
const catButtons = document.querySelectorAll(".cat-btn");
catButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    catButtons.forEach(b => b.setAttribute("aria-pressed", "false"));
    btn.setAttribute("aria-pressed", "true");
    const cat = btn.dataset.cat;
    const filtered = cat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === cat);
    renderShop(filtered);
  });
});

const defaultAllButton = document.querySelector('.cat-btn[data-cat="all"]');
if (defaultAllButton) {
  defaultAllButton.setAttribute('aria-pressed', 'true');
}

renderShop(PRODUCTS);

/* =========================================================
   SEARCH
   ========================================================= */
const searchInput = document.getElementById("product-search");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    const activeBtn = document.querySelector('.cat-btn[aria-pressed="true"]');
    const activeCat = activeBtn ? activeBtn.dataset.cat : "all";
    let list = activeCat === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
    if (q) {
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    }
    renderShop(list);
  });
}

/* =========================================================
   CART / BUY ACTIONS (demo)
   ========================================================= */
let cartCount = Number(localStorage.getItem("voltCartCount")) || 3;
const navbarCartLink = document.querySelector(".cart-btn");
const navCartCountEl = document.getElementById("nav-cart-count");

function refreshCartCount() {
  if (navCartCountEl) navCartCountEl.textContent = String(cartCount);
  if (navbarCartLink) navbarCartLink.setAttribute("aria-label", `Shopping cart, ${cartCount} items`);
  localStorage.setItem("voltCartCount", String(cartCount));
}

refreshCartCount();

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const id = btn.dataset.id;
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  if (btn.dataset.action === "cart" || btn.dataset.action === "buy") {
    cartCount += 1;
    refreshCartCount();
    if (btn.dataset.action === "cart") {
      showToast(`Added “${p.name}” to cart`);
      setTimeout(() => {
        window.location.href = "cart.html";
      }, 350);
    } else {
      showToast(`Added “${p.name}” to cart and checkout is ready`);
      setTimeout(() => {
        window.location.href = "cart.html";
      }, 350);
    }
  }
});

/* =========================================================
   TOAST
   ========================================================= */
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

/* =========================================================
   MOBILE MENU
   ========================================================= */
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (menuToggle && mobileMenu) {
  function setMenuState(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    menuToggle.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
    if (!isOpen) {
      const first = mobileMenu.querySelector("a");
      if (first) first.focus();
    }
  });

  mobileMenu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuState(false);
      menuToggle.focus();
    }
  });
}
