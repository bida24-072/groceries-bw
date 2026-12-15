const store = Store.getSelected();
const itemsEl = document.getElementById("cart-items");
const emptyEl = document.getElementById("cart-empty");
const totalsEl = document.getElementById("totals");
const form = document.getElementById("checkout-form");

function renderCart() {
  const items = Cart.get();
  if (!items.length) {
    emptyEl.classList.remove("hidden");
    itemsEl.innerHTML = "";
    totalsEl.innerHTML = "";
    form.classList.add("hidden");
    return;
  }
  emptyEl.classList.add("hidden");
  form.classList.remove("hidden");

  itemsEl.innerHTML = items.map(i => {
    const p = PRODUCTS.find(x => x.id === i.id);
    if (!p) return "";
    return `
      <div class="bg-white rounded-xl border p-4 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="text-3xl">${p.image}</div>
          <div>
            <div class="font-medium">${p.name}</div>
            <div class="text-sm text-gray-500">${money(p.price)} each</div>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button data-dec="${p.id}" class="w-8 h-8 border rounded-lg">−</button>
          <span class="w-6 text-center">${i.qty}</span>
          <button data-inc="${p.id}" class="w-8 h-8 border rounded-lg">+</button>
          <div class="w-24 text-right font-medium">${money(p.price * i.qty)}</div>
        </div>
      </div>
    `;
  }).join("");

  itemsEl.querySelectorAll("button[data-inc]").forEach(b => {
    b.onclick = () => {
      const item = Cart.get().find(i => i.id === b.dataset.inc);
      Cart.setQty(b.dataset.inc, item.qty + 1);
      renderCart();
    };
  });
  itemsEl.querySelectorAll("button[data-dec]").forEach(b => {
    b.onclick = () => {
      const item = Cart.get().find(i => i.id === b.dataset.dec);
      Cart.setQty(b.dataset.dec, item.qty - 1);
      renderCart();
    };
  });

  const subtotal = Cart.subtotal();
  const delivery = store ? store.delivery : 0;
  totalsEl.innerHTML = `
    <h2 class="font-semibold mb-3">Order summary</h2>
    <div class="flex justify-between text-sm mb-1"><span>Subtotal</span><span>${money(subtotal)}</span></div>
    <div class="flex justify-between text-sm mb-1"><span>Delivery${store ? ` (${store.name})` : ''}</span><span>${money(delivery)}</span></div>
    <div class="flex justify-between font-semibold border-t mt-2 pt-2"><span>Total</span><span>${money(subtotal + delivery)}</span></div>
  `;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!store) { alert("Choose a store first."); return; }
  const data = new FormData(form);
  const paymentMethod = data.get("payment");
  const btn = form.querySelector("button[type=submit]");
  btn.disabled = true;
  btn.textContent = "Processing…";

  // Simulated payment
  setTimeout(() => {
    const order = {
      ref: "BW-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
      store: store.name + " — " + store.branch,
      name: data.get("name"),
      phone: data.get("phone"),
      address: data.get("address"),
      slot: data.get("slot"),
      payment: paymentMethod,
      items: Cart.get().map(i => {
        const p = PRODUCTS.find(x => x.id === i.id);
        return { name: p.name, qty: i.qty, price: p.price };
      }),
      subtotal: Cart.subtotal(),
      delivery: store.delivery,
      total: Cart.subtotal() + store.delivery
    };
    localStorage.setItem("bw_last_order", JSON.stringify(order));
    Cart.clear();
    window.location.href = "order.html";
  }, 1400);
});

renderCart();
