// Shared helpers for store selection and cart (localStorage).
const Store = {
  getSelected() {
    const id = localStorage.getItem("bw_store");
    return STORES.find(s => s.id === id) || null;
  },
  setSelected(id) {
    localStorage.setItem("bw_store", id);
  },
  clearSelected() {
    localStorage.removeItem("bw_store");
  }
};

const Cart = {
  key() {
    const s = Store.getSelected();
    return s ? `bw_cart_${s.id}` : "bw_cart";
  },
  get() {
    try { return JSON.parse(localStorage.getItem(this.key())) || []; }
    catch { return []; }
  },
  save(items) {
    localStorage.setItem(this.key(), JSON.stringify(items));
    this.updateBadge();
  },
  add(productId, qty = 1) {
    const items = this.get();
    const found = items.find(i => i.id === productId);
    if (found) found.qty += qty;
    else items.push({ id: productId, qty });
    this.save(items);
  },
  setQty(productId, qty) {
    let items = this.get();
    if (qty <= 0) items = items.filter(i => i.id !== productId);
    else {
      const found = items.find(i => i.id === productId);
      if (found) found.qty = qty;
    }
    this.save(items);
  },
  clear() {
    localStorage.removeItem(this.key());
    this.updateBadge();
  },
  count() {
    return this.get().reduce((n, i) => n + i.qty, 0);
  },
  subtotal() {
    return this.get().reduce((sum, i) => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  },
  updateBadge() {
    const el = document.getElementById("cart-count");
    if (el) el.textContent = this.count();
  }
};

function money(n) {
  return "BWP " + n.toFixed(2);
}

document.addEventListener("DOMContentLoaded", () => Cart.updateBadge());
