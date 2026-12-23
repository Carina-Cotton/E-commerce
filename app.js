const WHATSAPP_NUMBER = "201271560990"; // 01271560990

const PRODUCTS = [
  {
    id: "p1",
    name: "بيجامة قطيفة بني بزراير وبنطلون مشجر  ",
    category: "pajamas",
    price: 1150,
    discountPrice: 980,
    sizes: ["M", "L", "XL", "2XL"],
    badge: "الأكثر مبيعاً",
    images: [
      "products/pajamas/p1/IMG-20261205-WA0022.jpg",
      "products/pajamas/p1/IMG-20261205-WA0054.jpg",
      "products/pajamas/p1/1796562279639.jpg",
      "products/pajamas/p1/1796656088711.jpg"
    ],
    image: "products/pajamas/p1/IMG-20261205-WA0022.jpg",
    description: "طقم بيجامة شتوي ناعم بأزرار أمامية وبنطلون قطيفة مريح."
  },
  {
    id: "p2",
    name: " بيجامة بتوب عنابي بنطلون كاروهات ",
    category: "pajamas",
    price: 1130,
    discountPrice: 960,
    sizes: ["M", "L", "XL", "2XL"],
    badge: "خصم",
    images: [
      "products/pajamas/p2/1796562259481.jpg",
      "products/pajamas/p2/IMG-20261205-WA0050.jpg",
      "products/pajamas/p2/IMG-20261205-WA0052.jpg",
      "products/pajamas/p2/1796565310041.jpg"
    ],
    image: "products/pajamas/p2/IMG-20261205-WA0050.jpg",
    description: "طقم قطيفة فاخر مع بنطلون كارو مريح."
  },
  {
    id: "p3",
    name: "بيجامة كحلي بنطلون مشجر ",
    category: "pajamas",
    price: 1130,
    discountPrice: 960,
    sizes: ["M", "L", "XL", "2XL"],
    badge: null,
    images: [
      "products/pajamas/p3/1796562263980.jpg",
      "products/pajamas/p3/IMG-20261205-WA0049.jpg",
      "products/pajamas/p3/IMG-20261205-WA0055.jpg",
      "products/pajamas/p3/1796565318364.jpg"
    ],
    image: "products/pajamas/p3/IMG-20261205-WA0055.jpg",
    description: "توب مطرز بفراشة رقيقة مع بنطلون بنقشة زهور هادئة."
  },
  {
    id: "p4",
    name: "بيجامة قطيفة زيتي وبنطلون كاروهات  ",
    category: "pajamas",
    price: 1130,
    discountPrice: 960,
    sizes: ["M", "L", "XL", "2XL"],
    badge: null,
    images: [
      "products/pajamas/p4/1796562267282.jpg",
      "products/pajamas/p4/IMG-20261205-WA0030.jpg",
      "products/pajamas/p4/IMG-20261205-WA0031.jpg",
      "products/pajamas/p4/1796656085055.jpg"
    ],
    image: "products/pajamas/p4/IMG-20261205-WA0031.jpg",
    description: "طقم بيجامة قطني لإحساس بالراحة والنعومة طوال اليوم."
  },
  {
    id: "p5",
    name: "بيجامة فرو سوستة زيتي ",
    category: "pajamas",
    price: 1150,
    discountPrice: 980,
    sizes: ["M", "L", "XL", "2XL"],
    badge: "جديد",
    images: [
      "products/pajamas/p5/1796562274712.jpg",
      "products/pajamas/p5/IMG-20261205-WA0064.jpg",
      "products/pajamas/p5/IMG-20261205-WA0066.jpg",
      "products/pajamas/p5/1796565324082.jpg"
    ],
    image: "products/pajamas/p5/IMG-20261205-WA0064.jpg",
    description: "طقم نوم خفيف ومسامي بقصة مريحة وخامة ناعمة."
  },
  {
    id: "p6",
    name: "بيجامة 3 قطع كحلي   ",
    category: "pajamas",
    price: 1545,
    discountPrice: 1310,
    sizes: ["M", "L", "XL", "2XL"],
    badge: "مميز",
    images: [
      "products/pajamas/p6/IMG-20261205-WA0044.jpg",
      "products/pajamas/p6/IMG-20261205-WA0073.jpg",
      "products/pajamas/p6/1796562439741.jpg",
      "products/pajamas/p6/1796656075621.jpg"
    ],
    image: "products/pajamas/p6/IMG-20261205-WA0044.jpg",
    description: "تصميم أنيق بنقشات نباتية هادئة وخامة قطيفة فاخرة."
  },
  {
    id: "p7",
    name: "بيجامة فرو بزراير وبنقشه الورد ",
    category: "pajamas",
    price: 1355,
    discountPrice: 1150,
    sizes: ["L", "XL", "2XL"],
    badge: "جديد",
    images: [
      "products/pajamas/p7/IMG-20261217-WA0001.jpg",
      "products/pajamas/p7/IMG-20261217-WA0002.jpg",
      "products/pajamas/p7/IMG-20261215-WA0013.jpg",
      "products/pajamas/p7/1797495216695.jpg"
    ],
    image: "products/pajamas/p7/IMG-20261217-WA0001.jpg",
    description: "يجامة فرو بزراير مع بنطلون بنقشة الورود، مثالي لأيام الشتاء."
  },
  {
    id: "p8",
    name: "بيجامة بزراير زرقاء بنقشة الثلج   ",
    category: "pajamas",
    price: 1075,
    discountPrice: 910,
    sizes: ["L", "XL", "2XL", "3XL"],
    badge: null,
    images: [
      "products/pajamas/p8/IMG-20261214-WA0005.jpg",
      "products/pajamas/p8/IMG-20261217-WA0003.jpg",
      "products/pajamas/p8/1797496352487.jpg"
    ],
    image: "products/pajamas/p8/IMG-20261214-WA0005.jpg",
    description: "طقم بيتي دافئ بقصة مريحة وعملية."
  },
  {
    id: "p9",
    name: "بيجامة فرو كشمير بتطريز قلب وبنطلون تايجر   ",
    category: "pajamas",
    price: 1355,
    discountPrice: 1150,
    sizes: ["M", "L", "XL", "2XL"],
    badge: null,
    images: [
      "products/pajamas/p9/IMG-20261214-WA0015.jpg",
      "products/pajamas/p9/IMG-20261217-WA0000.jpg",
      "products/pajamas/p9/1797765301783.jpg"
    ],
    image: "products/pajamas/p9/IMG-20261214-WA0015.jpg",
    description: "طقم ناعم بمرونة لطيفة تمنحك حرية الحركة طوال اليوم."
  },
  {
    id: "p10",
    name: "بيجامة قطيفة كحلي بكابيشو وبنطلون منقوش  ",
    category: "pajamas",
    price: 925,
    discountPrice: 790,
    sizes: ["M", "L", "XL", "2XL"],
    badge: "عرض خاص",
    images: [
      "products/pajamas/p10/IMG-20261214-WA0006.jpg",
      "products/pajamas/p10/IMG-20261217-WA0004.jpg",
      "products/pajamas/p10/1797496435083.jpg"
    ],
    image: "products/pajamas/p10/IMG-20261214-WA0006.jpg",
    description: "طقم بيجامة بنقشات أنيقة وخامة قطيفة لطيفة على البشرة."
  },
  {
    id: "p11",
    name: "بيجامة قطيفة كحلي بطبعة وبنطلون منقوش   ",
    category: "pajamas",
    price: 925,
    discountPrice: 790,
    sizes: ["M", "L", "XL", "2XL"],
    badge: "عرض خاص",
    images: [
      "products/pajamas/p11/IMG-20261214-WA0012.jpg",
      "products/pajamas/p11/IMG-20261214-WA0008(1).jpg",
      "products/pajamas/p11/1797420099929.jpg"
    ],
    image: "products/pajamas/p11/IMG-20261214-WA0012.jpg",
    description: "طقم يومي خفيف من بألوان هادئة ومريحة."
  },
  {
    id: "a1",
    name: "عباية بينك تايجر بكابيشو ودانتيل ",
    category: "plus",
    price: 1070,
    discountPrice: 910,
    sizes: ["XL", "2XL", "3XL", "4XL"],
    badge: null,
    images: [
      "products/abayas/a1/IMG-20261214-WA0016.jpg",
      "products/abayas/a1/IMG-20261218-WA0008.jpg"
    ],
    image: "products/abayas/a1/IMG-20261214-WA0016.jpg",
    description: "تصميم مريح من خامة قطيفة دافئة وعالية الجودة."
  },
  {
    id: "a2",
    name: "عباية موف بتطريز على الصدر ",
    category: "plus",
    price: 1070,
    discountPrice: 910,
    sizes: ["3XL", "4XL", "5XL", "6XL"],
    badge: null,
    images: [
      "products/abayas/a2/IMG-20261214-WA0007.jpg",
      "products/abayas/a2/IMG-20261214-WA0009.jpg"
    ],
    image: "products/abayas/a2/IMG-20261214-WA0007.jpg",
    description: "قصة واسعة ومريحة بمقاسات كبيرة من القطيفة الناعمة."
  },
  {
    id: "a3",
    name: "عباية ببني بتطريز على الصدر ",
    category: "plus",
    price: 1070,
    discountPrice: 910,
    sizes: ["3XL", "4XL", "5XL", "6XL"],
    badge: null,
    images: [
      "products/abayas/a3/IMG-20261214-WA0011.jpg",
      "products/abayas/a3/IMG-20261214-WA0013.jpg",
      "products/abayas/a3/IMG-20261214-WA0014.jpg"
    ],
    image: "products/abayas/a3/IMG-20261214-WA0011.jpg",
    description: "تصميم عملي وأنيق بمقاسات حتى 6XL وخامة لطيفة على البشرة."
  },
  {
    id: "a4",
    name: "عباية أوف وايت منقوشة ببني وأسود بتطريز على الصدر ",
    category: "plus",
    price: 1070,
    discountPrice: 910,
    sizes: ["3XL", "4XL", "5XL", "6XL"],
    badge: null,
    images: [
      "products/abayas/a4/IMG-20261214-WA0010.jpg",
      "products/abayas/a4/IMG-20261218-WA0007.jpg"
    ],
    image: "products/abayas/a4/IMG-20261214-WA0010.jpg",
    description: "تصميم أنيق بمقاسات خاصة يجمع بين الدفء والراحة الفائقة."
  }
];

let state = {
  filter: "all",
  sort: "featured",
  search: "",
  bag: JSON.parse(localStorage.getItem("rose_cotton_bag_ar") || "[]"),
  activeProduct: null,
  selectedSize: null
};

const productGrid = document.getElementById("productGrid");
const bagCountEl = document.getElementById("bagCount");
const bagItemsEl = document.getElementById("bagItems");
const bagSubtotalEl = document.getElementById("bagSubtotal");

const searchBar = document.getElementById("searchBar");
const searchInput = document.getElementById("searchInput");
const productModal = document.getElementById("productModal");
const bagDrawer = document.getElementById("bagDrawer");
const bagBackdrop = document.getElementById("bagBackdrop");
const orderForm = document.getElementById("orderForm");
const formError = document.getElementById("formError");

function saveBag() {
  localStorage.setItem("rose_cotton_bag_ar", JSON.stringify(state.bag));
}

function getFilteredProducts() {
  let list = PRODUCTS.filter((p) => {
    const matchesFilter = state.filter === "all" || p.category === state.filter;
    const q = state.search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesFilter && matchesSearch;
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.discountPrice - b.discountPrice);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.discountPrice - a.discountPrice);
  }
  return list;
}

function renderProducts() {
  const items = getFilteredProducts();
  if (!items.length) {
    productGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--chocolate-muted);padding:3rem 0;">لا توجد منتجات مطابقة لبحثك حالياً.</p>`;
    return;
  }

  productGrid.innerHTML = items
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-media" data-open-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        </div>
        <div class="product-info">
          <h3 class="product-title" data-open-id="${p.id}">${p.name}</h3>
          <p class="product-sizes-hint">المقاسات: ${p.sizes.join(" - ")}</p>
          <div class="product-bottom">
            <div class="price-group">
              <span class="price-now">${p.discountPrice} ج.م</span>
              <span class="price-old">${p.price} ج.م</span>
            </div>
            <button class="quick-add-btn" data-quick-add="${p.id}">+ أضيفي للسلة</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function openProductModal(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  state.activeProduct = product;
  state.selectedSize = product.sizes[0];

  document.getElementById("modalImg").src = product.images[0];
  document.getElementById("modalImg").alt = product.name;
  document.getElementById("modalCode").textContent = `كود المنتج: ${product.id.toUpperCase()}`;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalPrice").textContent = `${product.discountPrice} ج.م`;
  document.getElementById("modalOldPrice").textContent = `${product.price} ج.م`;
  document.getElementById("modalDesc").textContent = product.description;

  const thumbsEl = document.getElementById("modalThumbs");
  thumbsEl.innerHTML = product.images
    .map(
      (src, idx) =>
        `<img src="${src}" alt="${product.name} ${idx + 1}" class="modal-thumb ${idx === 0 ? "active" : ""}" data-thumb-src="${src}" />`
    )
    .join("");

  const sizeOptionsEl = document.getElementById("sizeOptions");
  sizeOptionsEl.innerHTML = product.sizes
    .map(
      (sz, idx) =>
        `<button type="button" class="size-btn ${idx === 0 ? "active" : ""}" data-size="${sz}">${sz}</button>`
    )
    .join("");

  productModal.hidden = false;
}

function addToBag(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const chosenSize = size || product.sizes[0];

  const existing = state.bag.find(
    (item) => item.id === productId && item.size === chosenSize
  );
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      name: product.name,
      price: product.discountPrice,
      image: product.image,
      size: chosenSize,
      qty: 1
    });
  }

  saveBag();
  renderBag();
  openBag();
}

function updateQty(index, delta) {
  const item = state.bag[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.bag.splice(index, 1);
  }
  saveBag();
  renderBag();
}

function renderBag() {
  const totalCount = state.bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCountEl.textContent = totalCount;
  bagSubtotalEl.textContent = `${subtotal} ج.م`;

  if (!state.bag.length) {
    bagItemsEl.innerHTML = `<div class="bag-empty">سلة التسوق فارغة حالياً.<br/>اختاري ما يناسبك من تشكيلة Rose Cotton.</div>`;
    return;
  }

  bagItemsEl.innerHTML = state.bag
    .map(
      (item, idx) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4 class="bag-item-title">${item.name}</h4>
          <div class="bag-item-meta">المقاس: ${item.size} &middot; ${item.price} ج.م</div>
          <div class="bag-item-controls">
            <div class="qty-box">
              <button type="button" data-qty-minus="${idx}" aria-label="إنقاص الكمية">&minus;</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-plus="${idx}" aria-label="زيادة الكمية">+</button>
            </div>
            <button type="button" class="remove-btn" data-remove="${idx}">حذف</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openBag() {
  bagBackdrop.hidden = false;
  bagDrawer.hidden = false;
}

function closeBag() {
  bagBackdrop.hidden = true;
  bagDrawer.hidden = true;
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll("[data-filter]").forEach((el) => {
    el.classList.toggle("active", el.dataset.filter === filter);
  });
  renderProducts();
}

// Event Listeners
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.filter);
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll("[data-filter-link]").forEach((link) => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.filterLink);
  });
});

const productDetailPage = document.getElementById("productDetailPage");
if (productDetailPage) {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || PRODUCTS[0].id;
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  state.activeProduct = product;
  state.selectedSize = product.sizes[0];
  document.title = `${product.name} — Rose Cotton`;

  const detailImg = document.getElementById("detailImg");
  detailImg.src = product.images[0];
  detailImg.alt = product.name;
  document.getElementById("detailTitle").textContent = product.name;
  document.getElementById("detailPrice").textContent = `${product.discountPrice} ج.م`;
  document.getElementById("detailOldPrice").textContent = `${product.price} ج.م`;
  document.getElementById("detailDesc").textContent = product.description;

  const detailThumbs = document.getElementById("detailThumbs");
  detailThumbs.innerHTML = product.images
    .map(
      (src, idx) =>
        `<img src="${src}" alt="${product.name} ${idx + 1}" class="modal-thumb ${idx === 0 ? "active" : ""}" data-thumb-src="${src}" />`
    )
    .join("");

  detailThumbs.addEventListener("click", (e) => {
    const thumb = e.target.closest("[data-thumb-src]");
    if (!thumb) return;
    detailImg.src = thumb.dataset.thumbSrc;
    detailThumbs.querySelectorAll(".modal-thumb").forEach((t) => {
      t.classList.toggle("active", t === thumb);
    });
  });

  const detailSizes = document.getElementById("detailSizeOptions");
  detailSizes.innerHTML = product.sizes
    .map(
      (sz, idx) =>
        `<button type="button" class="size-btn ${idx === 0 ? "active" : ""}" data-size="${sz}">${sz}</button>`
    )
    .join("");

  detailSizes.addEventListener("click", (e) => {
    const btn = e.target.closest(".size-btn");
    if (!btn) return;
    state.selectedSize = btn.dataset.size;
    detailSizes.querySelectorAll(".size-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
  });

  document.getElementById("detailAddBtn").addEventListener("click", () => {
    addToBag(product.id, state.selectedSize);
  });
}

// Catalog Page Listeners
if (productGrid) {
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("searchToggle").addEventListener("click", () => {
    searchBar.hidden = !searchBar.hidden;
    if (!searchBar.hidden) searchInput.focus();
  });

  document.getElementById("searchClose").addEventListener("click", () => {
    searchBar.hidden = true;
    searchInput.value = "";
    state.search = "";
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  productGrid.addEventListener("click", (e) => {
    const openTarget = e.target.closest("[data-open-id]");
    if (openTarget) {
      window.location.href = `product.html?id=${encodeURIComponent(openTarget.dataset.openId)}`;
      return;
    }
    const addTarget = e.target.closest("[data-quick-add]");
    if (addTarget) {
      addToBag(addTarget.dataset.quickAdd);
    }
  });

  renderProducts();
}

document.getElementById("bagToggle").addEventListener("click", openBag);
document.getElementById("bagClose").addEventListener("click", closeBag);
bagBackdrop.addEventListener("click", closeBag);

bagItemsEl.addEventListener("click", (e) => {
  const minus = e.target.closest("[data-qty-minus]");
  if (minus) return updateQty(Number(minus.dataset.qtyMinus), -1);
  const plus = e.target.closest("[data-qty-plus]");
  if (plus) return updateQty(Number(plus.dataset.qtyPlus), 1);
  const rem = e.target.closest("[data-remove]");
  if (rem) {
    state.bag.splice(Number(rem.dataset.remove), 1);
    saveBag();
    renderBag();
  }
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.hidden = true;

  if (!state.bag.length) {
    formError.textContent = "يرجى إضافة منتج واحد على الأقل إلى السلة أولاً.";
    formError.hidden = false;
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !phone || !address) {
    formError.textContent = "يرجى إدخال الاسم ورقم الهاتف والعنوان بالكامل.";
    formError.hidden = false;
    return;
  }

  const subtotal = state.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemsText = state.bag
    .map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.id.toUpperCase()})\n   - المقاس: ${item.size}\n   - الكمية: ${item.qty}\n   - السعر: ${item.price * item.qty} ج.م`
    )
    .join("\n");

  const message =
    `*طلب جديد من موقع Carina Cotton*\n` +
    `--------------------------\n` +
    `*بيانات العميل:*\n` +
    `• الاسم: ${name}\n` +
    `• الهاتف: ${phone}\n` +
    `• العنوان: ${address}\n` +
    `--------------------------\n` +
    `*تفاصيل الطلب:*\n` +
    `${itemsText}\n` +
    `--------------------------\n` +
    `*الإجمالي:* ${subtotal} ج.م`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener");
});

// Initial render
renderBag();
