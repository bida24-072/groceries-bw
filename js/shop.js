const store = Store.getSelected();

if (!store) {
  document.getElementById("no-store").classList.remove("hidden");
  document.getElementById("store-header").innerHTML = "";
  document.getElementById("category-filter").innerHTML = "";
  document.getElementById("product-grid").innerHTML = "";
} else {
  document.getElementById("store-header").innerHTML = `
    <div class="bg-white rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold">${store.name} — ${store.branch}</h1>
        <p class="text-sm text-gray-500">${store.area} · Delivery ${money(store.delivery)} · ${store.eta}</p>
      </div>
      <a href="stores.html" class="text-sm text-emerald-700 hover:underline">Change store</a>
    </div>
  `;

  const products = PRODUCTS.filter(p => p.storeId === store.id);
  const categories = [...new Set(products.map(p => p.category))];
  let currentCategory = "All";

  const filterEl = document.getElementById("category-filter");
  const gridEl = document.getElementById("product-grid");

  function renderFilters() {
    filterEl.innerHTML = ["All", ...categories].map(c => `
      <button data-cat="${c}" class="px-3 py-1.5 rounded-full border text-sm ${c === currentCategory ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white border-gray-300 hover:border-emerald-600'}">${c}</button>
    `).join("");
    filterEl.querySelectorAll("button").forEach(b => {
      b.onclick = () => { currentCategory = b.dataset.cat; renderFilters(); renderProducts(); };
    });
  }

  function renderProducts() {
    const list = currentCategory === "All" ? products : products.filter(p => p.category === currentCategory);
    if (list.length === 0) {
      gridEl.innerHTML = `<p class="text-sm text-gray-500">No products in this category.</p>`;
      return;
    }
    gridEl.innerHTML = list.map(p => `
      <div class="product-card bg-white rounded-xl border p-4 flex flex-col">
        <div class="text-4xl mb-2">${p.image}</div>
        <div class="font-medium">${p.name}</div>
        <div class="text-sm text-gray-500">${p.category}</div>
        <div class="mt-2 text-emerald-700 font-semibold">${money(p.price)}</div>
        <button data-add="${p.id}" class="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg py-2 text-sm font-medium">Add to cart</button>
      </div>
    `).join("");
    gridEl.querySelectorAll("button[data-add]").forEach(btn => {
      btn.addEventListener("click", () => {
        Cart.add(btn.dataset.add, 1);
        btn.textContent = "Added";
        setTimeout(() => btn.textContent = "Add to cart", 800);
      });
    });
  }

  renderFilters();
  renderProducts();
}
