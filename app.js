const CLOTHES = [
  {
    id: 1,
    name: "Heavyweight Boxy Tee",
    category: "Tops",
    price: 550,
    color: "#3b5249",
    note: "230gsm combed cotton in slate sage."
  },
  {
    id: 2,
    name: "Relaxed Linen Overshirt",
    category: "Outerwear",
    price: 1150,
    color: "#7c6852",
    note: "Breezy button-down layer for warm days."
  },
  {
    id: 3,
    name: "Everyday Chino Shorts",
    category: "Bottoms",
    price: 750,
    color: "#4a5568",
    note: "Mid-thigh cut with deep side pockets."
  },
  {
    id: 4,
    name: "Ribbed Knit Tank",
    category: "Tops",
    price: 450,
    color: "#8c5843",
    note: "Soft stretch rib for easy layering."
  },
  {
    id: 5,
    name: "Tapered Twill Trousers",
    category: "Bottoms",
    price: 1290,
    color: "#2d3748",
    note: "Clean drape with an elastic back waist."
  },
  {
    id: 6,
    name: "Canvas Chore Jacket",
    category: "Outerwear",
    price: 1450,
    color: "#5f6f52",
    note: "Lightweight utility jacket with patch pockets."
  }
];

function formatPeso(amount) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

function filterClothesByCategory(items, category) {
  if (!category || category === "All") return items;
  return items.filter((item) => item.category === category);
}

function calculateBagTotal(items) {
  return items.reduce((sum, item) => sum + Number(item.price || 0), 0);
}

if (typeof document !== "undefined") {
  let activeCategory = "All";
  const bag = [];

  const productGrid = document.getElementById("productGrid");
  const bagDrawer = document.getElementById("bagDrawer");
  const bagToggle = document.getElementById("bagToggle");
  const closeBag = document.getElementById("closeBag");
  const bagItemsEl = document.getElementById("bagItems");
  const bagCountEl = document.getElementById("bagCount");
  const bagTotalEl = document.getElementById("bagTotal");
  const moveToForm = document.getElementById("moveToForm");
  const inquiryForm = document.getElementById("inquiryForm");
  const formStatus = document.getElementById("formStatus");

  function renderClothes() {
    const filtered = filterClothesByCategory(CLOTHES, activeCategory);
    productGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="card">
          <div>
            <div class="swatch" style="background:${item.color}">${item.category}</div>
            <div class="card-top" style="margin-top:0.75rem">
              <h3>${item.name}</h3>
              <span class="price">${formatPeso(item.price)}</span>
            </div>
            <p>${item.note}</p>
          </div>
          <div class="card-actions">
            <select class="size-select" aria-label="Size for ${item.name}" data-size-for="${item.id}">
              <option value="S">S</option>
              <option value="M" selected>M</option>
              <option value="L">L</option>
              <option value="XL">XL</option>
            </select>
            <button class="primary-btn" style="flex:1" type="button" data-add="${item.id}">
              Add to Bag
            </button>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderBag() {
    bagCountEl.textContent = String(bag.length);
    bagTotalEl.textContent = formatPeso(calculateBagTotal(bag));

    if (bag.length === 0) {
      bagItemsEl.innerHTML = `<li class="bag-item">Your bag is currently empty.</li>`;
      return;
    }

    bagItemsEl.innerHTML = bag
      .map(
        (entry, idx) => `
        <li class="bag-item">
          <span>${entry.name} (${entry.size}) — ${formatPeso(entry.price)}</span>
          <button class="icon-btn" type="button" data-remove="${idx}" aria-label="Remove item">✕</button>
        </li>
      `
      )
      .join("");
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderClothes();
    });
  });

  productGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add]");
    if (!addBtn) return;

    const id = Number(addBtn.dataset.add);
    const product = CLOTHES.find((c) => c.id === id);
    const sizeSelect = productGrid.querySelector(`[data-size-for="${id}"]`);
    const size = sizeSelect ? sizeSelect.value : "M";

    if (product) {
      bag.push({ ...product, size });
      renderBag();
    }
  });

  bagItemsEl.addEventListener("click", (event) => {
    const removeBtn = event.target.closest("[data-remove]");
    if (!removeBtn) return;

    const index = Number(removeBtn.dataset.remove);
    bag.splice(index, 1);
    renderBag();
  });

  bagToggle.addEventListener("click", () => {
    bagDrawer.hidden = false;
  });

  closeBag.addEventListener("click", () => {
    bagDrawer.hidden = true;
  });

  moveToForm.addEventListener("click", () => {
    const messageField = document.getElementById("customerMessage");
    if (bag.length > 0) {
      const summary = bag.map((item) => `${item.name} [${item.size}]`).join(", ");
      messageField.value = `Interested in: ${summary}`;
    }
    bagDrawer.hidden = true;
    document.getElementById("visit").scrollIntoView({ behavior: "smooth" });
  });

  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please complete all fields before sending.";
      return;
    }

    formStatus.textContent = `Thanks, ${name}! Your clothing inquiry has been noted.`;
    inquiryForm.reset();
  });

  renderClothes();
  renderBag();
}

if (typeof module !== "undefined") {
  module.exports = {
    CLOTHES,
    formatPeso,
    filterClothesByCategory,
    calculateBagTotal
  };
}