// ================= CONFIGURATION =================
const EMAILJS_PUBLIC_KEY = "Ld4Hi8ldZW7E7BpTu";
const EMAILJS_SERVICE_ID = "service_a8jj53k";
const EMAILJS_TEMPLATE_ID = "template_7j8dfmv";
const EMAILJS_RECEIPT_TEMPLATE_ID = "template_z0xigcl";

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD6lhNlLzqjANpBk4Td1R-IrUswo3gF0Ak",
  authDomain: "sa-perfumery.firebaseapp.com",
  projectId: "sa-perfumery",
  storageBucket: "sa-perfumery.firebasestorage.app",
  messagingSenderId: "332199155311",
  appId: "1:332199155311:web:bcf15368d1f7500b745f9a",
  measurementId: "G-C7NR6T2E8T"
};

const CURRENCY = "GH₵";
const ADMIN_EMAIL = "saperfumery353@gmail.com";

const STORAGE_KEY_PRODUCTS = "sa_perfumery_products_v1";
const STORAGE_KEY_ORDERS = "sa_perfumery_orders_v1";
const STORAGE_KEY_THEME = "sa_perfumery_theme_v1";

// Initialize Firebase, Firestore & Authentication
let db = null;
let auth = null;

if (window.firebase) {
  if (!firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }

  db = firebase.firestore();
  auth = firebase.auth();
}

// Initialize EmailJS safely
if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

// Full Inventory Catalog
const DEFAULT_PRODUCTS = [
  { id: "sa-01", name: "Pure Spirit", family: "Fresh & Citrus", size: "100ml EDP", price: 220.00, stock: 11, notes: "Crisp Citrus, Clean White Musk, Subtle Woods", image: "" },
  { id: "sa-02", name: "Stalwart", family: "Fresh & Citrus", size: "100ml EDP", price: 270.00, stock: 16, notes: "Bergamot, Ginger, Grapefruit, Cinnamon, Ambergris & Leather", image: "" },
  { id: "sa-03", name: "Fakhar", family: "Amber & Spicy", size: "100ml EDP", price: 250.00, stock: 5, notes: "Crisp Apple, Bergamot, Lavender, Tonka Bean & Amberwood", image: "" },
  { id: "sa-04", name: "Intensio", family: "Woody & Oud", size: "100ml EDP", price: 200.00, stock: 3, notes: "Warm Spices, Aromatic Herbs, Rich Woody Base", image: "" },
  { id: "sa-05", name: "Just Now", family: "Fresh & Citrus", size: "100ml EDP", price: 180.00, stock: 12, notes: "Zesty Bergamot, Aquatic Breeze, Soft Cedar", image: "" },
  { id: "sa-06", name: "Ramz Gold", family: "Amber & Spicy", size: "100ml EDP", price: 200.00, stock: 11, notes: "Sweet Pear, Apple, Warm Vanilla, Amber & Sandalwood", image: "" },
  { id: "sa-07", name: "Hayati Blue", family: "Fresh & Citrus", size: "100ml EDP", price: 170.00, stock: 11, notes: "Lattafa Hayaati Al Maleky — Bergamot, Ginger, Marine Notes & Musk", image: "" },
  { id: "sa-08", name: "Freewill", family: "Floral", size: "100ml EDP", price: 220.00, stock: 4, notes: "Mandarin Orange, Jasmine, Orange Blossom, Madagascar Vanilla & Musk", image: "" },
  { id: "sa-09", name: "Roseate", family: "Floral", size: "100ml EDP", price: 270.00, stock: 10, notes: "Lychee, Rhubarb, Turkish Rose, Peony, Cashmeran & White Musk", image: "" },
  { id: "sa-10", name: "Khamrah", family: "Amber & Spicy", size: "100ml EDP", price: 450.00, stock: 1, notes: "Cinnamon, Nutmeg, Dates, Praline, Vanilla, Tonka Bean & Myrrh", image: "" },
  { id: "sa-11", name: "Lamasat", family: "Woody & Oud", size: "100ml EDP", price: 200.00, stock: 4, notes: "Lamsat Harir — Grape, Blackcurrant, Tuberose, Jasmine & Patchouli", image: "" },
  { id: "sa-12", name: "Symphony", family: "Amber & Spicy", size: "100ml EDP", price: 220.00, stock: 0, notes: "Symphony Notte — Warm Spices, Dark Woods, Velvet Amber", image: "" },
  { id: "sa-13", name: "Opposite", family: "Woody & Oud", size: "100ml EDP", price: 270.00, stock: 2, notes: "Smoky Cedar, Spiced Cardamom, Smooth Leather", image: "" },
  { id: "sa-14", name: "Club de Nuit Untold (105ml)", family: "Amber & Spicy", size: "105ml EDP", price: 450.00, stock: 0, notes: "Saffron, Jasmine, Amberwood, Ambergris & Fir Resin", image: "" },
  { id: "sa-15", name: "Club de Nuit Woman", family: "Floral", size: "105ml EDP", price: 420.00, stock: 1, notes: "Orange, Bergamot, Rose, Jasmine, Patchouli & Vanilla", image: "" },
  { id: "sa-16", name: "Club de Nuit Iconic", family: "Fresh & Citrus", size: "105ml EDP", price: 550.00, stock: 1, notes: "Grapefruit, Mint, Pink Pepper, Ginger, Incense & Sandalwood", image: "" },
  { id: "sa-17", name: "Club de Nuit Maleka", family: "Floral", size: "105ml EDP", price: 440.00, stock: 1, notes: "Luminous Florals, Warm Musk, Golden Amber", image: "" },
  { id: "sa-18", name: "Club de Nuit Intense Man", family: "Woody & Oud", size: "105ml EDT", price: 450.00, stock: 1, notes: "Lemon, Pineapple, Blackcurrant, Smoky Birch, Musk & Ambergris", image: "" },
  { id: "sa-19", name: "Club de Nuit Untold (200ml)", family: "Amber & Spicy", size: "200ml EDP", price: 800.00, stock: 4, notes: "Saffron, Jasmine, Amberwood, Ambergris & Fir Resin (Collector Size)", image: "" },
  { id: "sa-20", name: "Club de Nuit Sillage", family: "Fresh & Citrus", size: "105ml EDP", price: 500.00, stock: 1, notes: "Bergamot, Blackcurrant, Violet Leaf, Iris, Ambroxan & Musk", image: "" },
  { id: "sa-21", name: "Club de Nuit Milestone", family: "Fresh & Citrus", size: "105ml EDP", price: 520.00, stock: 1, notes: "Sea Salt, Red Fruits, Bergamot, Violet, White Woods & Musk", image: "" },
  { id: "sa-22", name: "The Kingdom", family: "Amber & Spicy", size: "100ml EDP", price: 300.00, stock: 6, notes: "Sage, Lavender, Mint, Vanilla, Tobacco & Tonka Bean", image: "" },
  { id: "sa-23", name: "Tarwah Gold", family: "Amber & Spicy", size: "100ml EDP", price: 300.00, stock: 6, notes: "Lattafa Tharwah Gold — Lavender, Bergamot, Orange Blossom, Vanilla & Amber", image: "" },
  { id: "sa-24", name: "Ameerat", family: "Floral", size: "100ml EDP", price: 200.00, stock: 8, notes: "Ameerat Al Arab — Citrus, White Musk, Jasmine, Aloe Vera & Oud", image: "" },
  { id: "sa-25", name: "Urbanist", family: "Fresh & Citrus", size: "100ml EDP", price: 220.00, stock: 10, notes: "Crisp Lemon, Aromatic Lavender, Cedarwood & Clean Musk", image: "" },
  { id: "sa-26", name: "Fakhar Lattafa", family: "Amber & Spicy", size: "100ml EDP", price: 250.00, stock: 5, notes: "Apple, Ginger, Bergamot, Sage, Juniper Berries, Amberwood & Tonka", image: "" }
];

// ================= STATE MANAGEMENT =================
let products = JSON.parse(localStorage.getItem(STORAGE_KEY_PRODUCTS)) || [...DEFAULT_PRODUCTS];
let orders = JSON.parse(localStorage.getItem(STORAGE_KEY_ORDERS)) || [];
let cart = [];
let activeFilter = "All";
let isAdminUnlocked = false;
let photoTargetProductId = null;

let ordersUnsubscribe = null;
let productsUnsubscribe = null;
let productsCollectionEmpty = false;
let isSeedingProducts = false;

function isAuthorisedAdmin(user) {
  return Boolean(
    user &&
    user.email &&
    user.email.toLowerCase() === ADMIN_EMAIL
  );
}

function formatMoney(amount) {
  return `${CURRENCY}${Number(amount).toFixed(2)}`;
}

function saveLocalCache() {
  try {
    localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(orders));
  } catch (e) {
    console.warn("Local cache full:", e);
  }
}

// ================= REAL-TIME FIREBASE SYNC =================
async function seedDefaultProducts() {
  if (!db || isSeedingProducts || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  isSeedingProducts = true;

  try {
    const batch = db.batch();

    DEFAULT_PRODUCTS.forEach((item) => {
      batch.set(db.collection("products").doc(item.id), item);
    });

    await batch.commit();
    productsCollectionEmpty = false;
  } catch (err) {
    console.error("Initial product setup failed:", err);
    showToast("Could not initialise the product catalogue.");
  } finally {
    isSeedingProducts = false;
  }
}

function initFirestoreSync() {
  if (!db || !auth) {
    console.warn("Firebase is not available. Cloud sync and staff login are disabled.");
    return;
  }

  // Products are public to read, but only an authenticated admin can seed or change them.
  productsUnsubscribe = db.collection("products").onSnapshot(
    async (snapshot) => {
      if (snapshot.empty) {
        productsCollectionEmpty = true;
        products = [...DEFAULT_PRODUCTS];
        renderCatalog();

        if (isAuthorisedAdmin(auth.currentUser)) {
          await seedDefaultProducts();
        }

        return;
      }

      productsCollectionEmpty = false;

      products = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      saveLocalCache();
      renderCatalog();

      if (isAdminUnlocked) {
        renderAdminDashboard();
      }
    },
    (err) => {
      console.warn("Firestore products fallback:", err.message);
      renderCatalog();
    }
  );

  // Customer orders are only read while the allowlisted admin is signed in.
  function stopOrdersSync() {
    if (ordersUnsubscribe) {
      ordersUnsubscribe();
      ordersUnsubscribe = null;
    }

    orders = [];
    saveLocalCache();

    if (isAdminUnlocked) {
      renderAdminDashboard();
    }
  }

  function startOrdersSync() {
    if (ordersUnsubscribe || !isAuthorisedAdmin(auth.currentUser)) {
      return;
    }

    ordersUnsubscribe = db.collection("orders").onSnapshot(
      (snapshot) => {
        orders = snapshot.docs
          .map((doc) => ({
            docId: doc.id,
            ...doc.data()
          }))
          .sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));

        saveLocalCache();

        if (isAdminUnlocked) {
          renderAdminDashboard();
        }
      },
      (err) => {
        console.error("Orders sync error:", err.message);
        showToast("Could not load customer orders. Check Firestore permissions.");
      }
    );
  }

  auth.onAuthStateChanged((user) => {
    if (user && !isAuthorisedAdmin(user)) {
      auth.signOut().catch((err) => {
        console.error("Rejected sign-in cleanup:", err);
      });
      return;
    }

    isAdminUnlocked = isAuthorisedAdmin(user);

    if (isAdminUnlocked) {
      if (productsCollectionEmpty) {
        seedDefaultProducts();
      }

      startOrdersSync();
      switchView("admin");
    } else {
      stopOrdersSync();

      document.getElementById("admin-view").classList.add("hidden");
      document.getElementById("store-view").classList.remove("hidden");
      document.getElementById("nav-store").classList.add("active");

      renderCatalog();
    }
  });
}

// Helper: Renders either the uploaded image or a named placeholder box
function renderProductMedia(product) {
  if (product.image && product.image.trim() !== "") {
    return `<img src="${product.image}" alt="${product.name}" loading="lazy" />`;
  }

  return `
    <div class="named-photo-box">
      <span class="box-brand">SA PERFUMERY</span>
      <strong class="box-title">${product.name}</strong>
      <span class="box-sub">Photo Box &bull; ${product.size}</span>
    </div>
  `;
}

// ================= STOREFRONT RENDERING =================
function renderCatalog() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered = activeFilter === "All"
    ? products
    : products.filter(p => p.family === activeFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--text-muted);">No fragrances currently listed under this scent family.</p>`;
    return;
  }

  grid.innerHTML = filtered.map(product => {
    const stockCount = Number(product.stock);
    const outOfStock = stockCount <= 0;

    const stockBadge = outOfStock
      ? `<span class="stock-tag out">Sold Out (0 Left)</span>`
      : stockCount <= 4
        ? `<span class="stock-tag low">Only ${stockCount} Left</span>`
        : `<span class="stock-tag">${stockCount} Bottles Left</span>`;

    return `
      <article class="product-card ${outOfStock ? "is-sold-out" : ""}">
        <div class="product-img-wrap">
          ${renderProductMedia(product)}
          ${stockBadge}
        </div>

        <div class="product-body">
          <div class="product-meta">
            <span>${product.family}</span>
            <span>${product.size}</span>
          </div>

          <h3 class="product-title">${product.name}</h3>
          <p class="product-notes">${product.notes}</p>

          <div class="product-stock-line ${outOfStock ? "out" : ""}">
            ${outOfStock
              ? "Currently Out of Stock"
              : `Available Stock: <strong>${stockCount}</strong> ${stockCount === 1 ? "bottle" : "bottles"}`
            }
          </div>

          <div class="product-footer">
            <span class="product-price">${formatMoney(product.price)}</span>

            <button
              class="add-btn"
              onclick="addToCart('${product.id}')"
              ${outOfStock ? "disabled" : ""}
            >
              ${outOfStock ? "Sold Out" : "Add to Bag"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

// Filter pills
const filterBar = document.getElementById("filter-bar");

if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    if (!e.target.classList.contains("filter-pill")) return;

    document.querySelectorAll(".filter-pill").forEach(btn => {
      btn.classList.remove("active");
    });

    e.target.classList.add("active");
    activeFilter = e.target.dataset.family;

    renderCatalog();
  });
}

// ================= CART & ORDER SUBMISSION =================
function addToCart(productId) {
  const product = products.find(p => p.id === productId);

  if (!product || product.stock <= 0) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    if (existing.qty >= product.stock) {
      showToast(`Maximum available stock (${product.stock}) reached.`);
      return;
    }

    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      size: product.size,
      qty: 1
    });
  }

  updateCartUI();
  showToast(`${product.name} added to your bag.`);
}

function updateCartQty(productId, delta) {
  const index = cart.findIndex(item => item.id === productId);
  if (index === -1) return;

  const product = products.find(p => p.id === productId);
  const nextQty = cart[index].qty + delta;

  if (nextQty <= 0) {
    cart.splice(index, 1);
  } else if (product && nextQty > product.stock) {
    showToast(`Only ${product.stock} bottles in stock.`);
    return;
  } else {
    cart[index].qty = nextQty;
  }

  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const footerEl = document.getElementById("drawer-footer");

  const totalUnits = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalUnits;
  totalEl.textContent = formatMoney(totalPrice);

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p style="color: var(--text-muted); text-align:center; margin-top: 2.5rem;">Your fragrance bag is currently empty.</p>`;
    footerEl.classList.add("hidden");
    return;
  }

  footerEl.classList.remove("hidden");

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>${item.size} &bull; ${formatMoney(item.price * item.qty)}</span>
      </div>

      <div class="qty-controls">
        <button class="qty-btn" onclick="updateCartQty('${item.id}', -1)">-</button>
        <span>${item.qty}</span>
        <button class="qty-btn" onclick="updateCartQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join("");
}

function toggleCart(open) {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");

  if (open) {
    drawer.classList.add("open");
    overlay.classList.remove("hidden");
  } else {
    drawer.classList.remove("open");
    overlay.classList.add("hidden");
  }
}

async function submitOrder(event) {
  event.preventDefault();

  if (cart.length === 0) return;

  const submitBtn = document.getElementById("submit-order-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Dispatching Order...";

  const customerName = document.getElementById("cust-name").value.trim();
  const customerPhone = document.getElementById("cust-phone").value.trim();
  const customerEmail = document.getElementById("cust-email").value.trim();
  const customerAddress = document.getElementById("cust-address").value.trim();
  const customerNotes = document.getElementById("cust-notes").value.trim() || "None";

  const orderId = "SA-" + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleString();

  const totalAmount = cart
    .reduce((sum, item) => sum + item.price * item.qty, 0)
    .toFixed(2);

  const formattedTotal = formatMoney(totalAmount);

  const itemsSummary = cart
    .map(item => `${item.qty}x ${item.name} (${item.size}) - ${formatMoney(item.price * item.qty)}`)
    .join("\n");

  const itemsTableRows = cart
    .map(item => `
      <tr>
        <td style="padding: 9px 12px; border: 1px solid #e5dec9;">
          <strong>${item.name}</strong>
          <span style="color: #666057; font-size: 12px;">(${item.size})</span>
        </td>
        <td style="padding: 9px 12px; border: 1px solid #e5dec9; text-align: center;">${item.qty}</td>
        <td style="padding: 9px 12px; border: 1px solid #e5dec9; text-align: right;">${formatMoney(item.price)}</td>
        <td style="padding: 9px 12px; border: 1px solid #e5dec9; text-align: right; font-weight: bold;">${formatMoney(item.price * item.qty)}</td>
      </tr>
    `)
    .join("");

  const templateParams = {
    order_id: orderId,
    order_date: orderDate,
    customer_name: customerName,
    customer_phone: customerPhone,
    customer_email: customerEmail,
    delivery_address: customerAddress,
    items_ordered: itemsSummary,
    items_table_rows: itemsTableRows,
    estimated_total: formattedTotal,
    customer_notes: customerNotes
  };

  try {
    const newOrder = {
      orderId,
      date: orderDate,
      createdAtMs: Date.now(),
      customerName,
      customerPhone,
      customerEmail,
      customerAddress,
      customerNotes,
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        qty: Number(item.qty)
      })),
      itemsSummary,
      totalAmount
    };

    if (db) {
      await db.collection("orders").doc(orderId).set(newOrder);
    } else {
      orders.unshift(newOrder);
    }

    if (window.emailjs) {
      const emailTasks = [
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      ];

      if (EMAILJS_RECEIPT_TEMPLATE_ID && EMAILJS_RECEIPT_TEMPLATE_ID !== "YOUR_RECEIPT_ID") {
        emailTasks.push(
          emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_RECEIPT_TEMPLATE_ID, templateParams)
        );
      }

      Promise.allSettled(emailTasks).catch(err => {
        console.warn("Email warning:", err);
      });
    }

    saveLocalCache();
    cart = [];

    document.getElementById("order-form").reset();

    updateCartUI();
    renderCatalog();

    if (isAdminUnlocked) {
      renderAdminDashboard();
    }

    toggleCart(false);
    showToast(`Order ${orderId} placed! Receipt sent to ${customerEmail}.`);

  } catch (err) {
    console.error("Order Error:", err);
    showToast("Could not place order. Check your internet connection and try again.");

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Place Order Request";
  }
}

// ================= STAFF / ADMIN DASHBOARD & INVENTORY =================
function switchView(view) {
  const storeView = document.getElementById("store-view");
  const adminView = document.getElementById("admin-view");
  const navStore = document.getElementById("nav-store");

  if (view === "admin") {
    if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
      openAdminGate();
      return;
    }

    storeView.classList.add("hidden");
    adminView.classList.remove("hidden");
    navStore.classList.remove("active");

    renderAdminDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });

  } else {
    // Viewing the customer shop does not sign the administrator out.
    adminView.classList.add("hidden");
    storeView.classList.remove("hidden");
    navStore.classList.add("active");

    renderCatalog();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function openAdminGate() {
  if (isAdminUnlocked && isAuthorisedAdmin(auth && auth.currentUser)) {
    switchView("admin");
    return;
  }

  const modal = document.getElementById("pin-modal");
  const emailInput = document.getElementById("admin-email-input");
  const passwordInput = document.getElementById("admin-pin-input");
  const errorEl = document.getElementById("pin-error");

  modal.classList.remove("hidden");

  emailInput.value = ADMIN_EMAIL;
  passwordInput.value = "";

  errorEl.textContent = "";
  errorEl.classList.add("hidden");

  setTimeout(() => passwordInput.focus(), 50);
}

function closePinModal() {
  document.getElementById("pin-modal").classList.add("hidden");
}

async function verifyAdminPin(event) {
  if (event) event.preventDefault();

  const email = document.getElementById("admin-email-input").value.trim().toLowerCase();
  const password = document.getElementById("admin-pin-input").value;
  const errorEl = document.getElementById("pin-error");

  errorEl.classList.add("hidden");

  if (!auth) {
    errorEl.textContent = "Authentication is unavailable. Please refresh and try again.";
    errorEl.classList.remove("hidden");
    return;
  }

  if (email !== ADMIN_EMAIL) {
    errorEl.textContent = "This email address is not authorised for staff access.";
    errorEl.classList.remove("hidden");
    return;
  }

  try {
    await auth.signInWithEmailAndPassword(email, password);

    closePinModal();
    document.getElementById("admin-pin-input").value = "";

  } catch (err) {
    console.error("Admin sign-in error:", err);

    errorEl.textContent = err.code === "auth/too-many-requests"
      ? "Too many attempts. Please wait a while before trying again."
      : "Sign-in failed. Check your email and password.";

    errorEl.classList.remove("hidden");
  }
}

async function sendAdminPasswordReset() {
  const user = auth && auth.currentUser;

  if (!isAdminUnlocked || !isAuthorisedAdmin(user)) return;

  try {
    await auth.sendPasswordResetEmail(user.email);
    showToast("Password reset email sent. Check your inbox.");

  } catch (err) {
    console.error("Password reset error:", err);
    showToast("Could not send the password reset email. Please try again.");
  }
}

async function logoutStaff() {
  if (!auth) return;

  try {
    await auth.signOut();

    closePinModal();
    showToast("You have been logged out.");

  } catch (err) {
    console.error("Logout error:", err);
    showToast("Could not log out. Please try again.");
  }
}

function renderAdminDashboard() {
  if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, p) => sum + Number(p.stock), 0);
  const lowStockCount = products.filter(p => Number(p.stock) <= 4).length;

  document.getElementById("kpi-total-products").textContent = totalProducts;
  document.getElementById("kpi-total-stock").textContent = totalStock;
  document.getElementById("kpi-low-stock").textContent = lowStockCount;
  document.getElementById("kpi-total-orders").textContent = orders.length;

  const tbody = document.getElementById("admin-inventory-body");

  tbody.innerHTML = products.map(p => {
    const hasPhoto = p.image && p.image.trim() !== "";

    const statusBadge = p.stock <= 0
      ? `<span class="badge-status badge-out">Sold Out (0)</span>`
      : p.stock <= 4
        ? `<span class="badge-status badge-low">Low (${p.stock} Left)</span>`
        : `<span class="badge-status badge-in">In Stock (${p.stock})</span>`;

    const thumbHtml = hasPhoto
      ? `<img src="${p.image}" alt="${p.name}" class="admin-thumb" />`
      : `<div class="admin-thumb-placeholder" title="No photo uploaded yet for ${p.name}">No Photo</div>`;

    return `
      <tr>
        <td>${thumbHtml}</td>
        <td><strong>${p.name}</strong></td>
        <td>${p.family}</td>
        <td>${p.size}</td>

        <td>
          <input
            type="number"
            class="price-input"
            step="0.01"
            min="1"
            value="${p.price}"
            onchange="updateProductField('${p.id}', 'price', this.value)"
          />
        </td>

        <td>
          <input
            type="number"
            class="stock-input"
            min="0"
            value="${p.stock}"
            onchange="updateProductField('${p.id}', 'stock', this.value)"
          />
        </td>

        <td>${statusBadge}</td>

        <td class="admin-row-actions">
          <button
            type="button"
            class="photo-btn"
            onclick="triggerUpdatePhoto('${p.id}')"
          >
            ${hasPhoto ? "Change Photo" : "+ Add Photo"}
          </button>

          <button
            type="button"
            class="delete-btn"
            onclick="deleteProduct('${p.id}')"
          >
            Remove
          </button>
        </td>
      </tr>
    `;
  }).join("");

  const ordersContainer = document.getElementById("admin-orders-list");
  const clearOrdersBtn = document.getElementById("clear-orders-btn");

  if (clearOrdersBtn) {
    clearOrdersBtn.classList.toggle("hidden", orders.length === 0);
  }

  if (orders.length === 0) {
    ordersContainer.innerHTML = `
      <p style="color: var(--text-muted); font-size: 0.88rem;">
        No active customer orders.
      </p>
    `;

  } else {
    ordersContainer.innerHTML = orders.map(o => `
      <div class="order-log-card">

        <div class="order-log-top">
          <span>${o.orderId} &mdash; ${o.customerName} (${o.customerPhone})</span>

          <div class="order-log-actions">
            <strong>${formatMoney(o.totalAmount)}</strong>

            <button
              type="button"
              class="complete-order-btn"
              onclick="deleteOrder('${o.orderId}')"
            >
              Completed &amp; Remove
            </button>
          </div>
        </div>

        <div class="order-log-details">
          <div>
            <strong>Address:</strong> ${o.customerAddress}
            &bull;
            <em>${o.date}</em>
          </div>

          <div style="margin-top:0.3rem; color: var(--text-main);">
            ${o.itemsSummary.replace(/\n/g, " | ")}
          </div>
        </div>

      </div>
    `).join("");
  }
}

async function updateProductField(id, field, value) {
  if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  const product = products.find(p => p.id === id);
  if (!product) return;

  const cleanVal = Math.max(0, Number(value));

  product[field] = cleanVal;

  saveLocalCache();
  renderAdminDashboard();
  renderCatalog();

  if (db) {
    try {
      await db.collection("products").doc(id).update({
        [field]: cleanVal
      });

    } catch (err) {
      console.error("Update field error:", err);
    }
  }

  showToast(`Saved ${product.name} ${field}.`);
}

function triggerUpdatePhoto(productId) {
  if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  photoTargetProductId = productId;

  const input = document.getElementById("update-photo-input");

  input.value = "";
  input.click();
}

const updatePhotoInput = document.getElementById("update-photo-input");

if (updatePhotoInput) {
  updatePhotoInput.addEventListener("change", async (e) => {
    if (
      !isAdminUnlocked ||
      !isAuthorisedAdmin(auth && auth.currentUser) ||
      !photoTargetProductId
    ) {
      return;
    }

    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const product = products.find(p => p.id === photoTargetProductId);
    if (!product) return;

    try {
      const compressed = await readAndResizeImage(file);

      product.image = compressed;

      saveLocalCache();
      renderAdminDashboard();
      renderCatalog();

      if (db) {
        await db.collection("products").doc(product.id).update({
          image: compressed
        });
      }

      showToast(`Saved photo for ${product.name} to cloud!`);

    } catch (err) {
      console.error("Photo save error:", err);
      showToast("Could not save selected photo.");

    } finally {
      photoTargetProductId = null;
    }
  });
}

async function deleteProduct(id) {
  if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  products = products.filter(p => p.id !== id);

  saveLocalCache();
  renderAdminDashboard();
  renderCatalog();

  if (db) {
    try {
      await db.collection("products").doc(id).delete();

    } catch (err) {
      console.error("Delete product error:", err);
    }
  }

  showToast("Perfume removed.");
}

async function deleteOrder(orderId) {
  if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  const order = orders.find(o => o.orderId === orderId || o.docId === orderId);
  const stockUpdates = [];

  if (order) {
    // Use structured items array, or parse itemsSummary for older orders.
    const orderedItems = Array.isArray(order.items) && order.items.length > 0
      ? order.items
      : String(order.itemsSummary || "")
          .split("\n")
          .map(line => {
            const match = line.match(/^(\d+)x\s+(.+?)\s+\(/);

            if (!match) return null;

            const qty = Number(match[1]);
            const name = match[2].trim();

            const found = products.find(
              p => p.name.toLowerCase() === name.toLowerCase()
            );

            return found ? { id: found.id, qty } : null;
          })
          .filter(Boolean);

    for (const item of orderedItems) {
      const product = products.find(p => p.id === item.id);

      if (product) {
        const nextStock = Math.max(
          0,
          Number(product.stock) - Number(item.qty)
        );

        product.stock = nextStock;

        if (db) {
          stockUpdates.push(
            db.collection("products").doc(product.id).update({
              stock: nextStock
            })
          );
        }
      }
    }
  }

  orders = orders.filter(
    o => o.orderId !== orderId && o.docId !== orderId
  );

  saveLocalCache();
  renderAdminDashboard();
  renderCatalog();

  if (db) {
    try {
      await Promise.all([
        ...stockUpdates,
        db.collection("orders").doc(orderId).delete()
      ]);

    } catch (err) {
      console.error("Complete order error:", err);
    }
  }

  showToast(`Order ${orderId} completed & inventory updated.`);
}

async function clearAllOrders() {
  if (
    !isAdminUnlocked ||
    !isAuthorisedAdmin(auth && auth.currentUser) ||
    orders.length === 0
  ) {
    return;
  }

  const currentOrders = [...orders];

  orders = [];

  saveLocalCache();
  renderAdminDashboard();

  if (db) {
    for (const o of currentOrders) {
      try {
        await db.collection("orders").doc(o.docId || o.orderId).delete();

      } catch (err) {
        console.error("Clear order error:", err);
      }
    }
  }

  showToast("All customer orders cleared.");
}

function toggleAddProductModal(open) {
  if (
    open &&
    (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser))
  ) {
    return;
  }

  const modal = document.getElementById("add-product-modal");

  if (open) {
    modal.classList.remove("hidden");
  } else {
    modal.classList.add("hidden");
  }
}

function readAndResizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 600;
        const scale = Math.min(1, maxWidth / img.width);

        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };

      img.onerror = reject;
      img.src = e.target.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function handleAddProduct(event) {
  event.preventDefault();

  if (!isAdminUnlocked || !isAuthorisedAdmin(auth && auth.currentUser)) {
    return;
  }

  const fileInput = document.getElementById("new-image-file");
  const urlInput = document.getElementById("new-image-url").value.trim();

  let finalImage = urlInput || "";

  if (fileInput.files && fileInput.files[0]) {
    try {
      finalImage = await readAndResizeImage(fileInput.files[0]);

    } catch (err) {
      showToast("Could not load photo. Added named photo box instead.");
    }
  }

  const newPerfume = {
    id: "sa-" + Date.now(),
    name: document.getElementById("new-name").value.trim(),
    family: document.getElementById("new-family").value,
    size: document.getElementById("new-size").value.trim(),
    price: parseFloat(document.getElementById("new-price").value),
    stock: parseInt(document.getElementById("new-stock").value, 10),
    notes: document.getElementById("new-notes").value.trim(),
    image: finalImage
  };

  if (db) {
    try {
      await db.collection("products").doc(newPerfume.id).set(newPerfume);

    } catch (err) {
      console.error("Add perfume error:", err);
      products.unshift(newPerfume);
    }

  } else {
    products.unshift(newPerfume);
  }

  saveLocalCache();

  document.getElementById("add-product-form").reset();

  toggleAddProductModal(false);

  renderAdminDashboard();
  renderCatalog();

  showToast(`${newPerfume.name} added to shop.`);
}

// ================= ADAPTIVE SYSTEM & MANUAL THEME =================
function getEffectiveTheme() {
  const saved = localStorage.getItem(STORAGE_KEY_THEME);

  if (saved === "light" || saved === "dark") {
    return saved;
  }

  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const iconEl = document.getElementById("theme-icon");

  if (iconEl) {
    iconEl.innerHTML = theme === "light" ? "&#9790;" : "&#9788;";
  }
}

function toggleTheme() {
  const next = getEffectiveTheme() === "light" ? "dark" : "light";

  localStorage.setItem(STORAGE_KEY_THEME, next);
  applyTheme(next);
}

if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    if (!localStorage.getItem(STORAGE_KEY_THEME)) {
      applyTheme(e.matches ? "light" : "dark");
    }
  });
}

// ================= UTILITIES =================
function showToast(message) {
  const toast = document.getElementById("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3500);
}

// Initialize
applyTheme(getEffectiveTheme());
renderCatalog();
updateCartUI();
initFirestoreSync();
