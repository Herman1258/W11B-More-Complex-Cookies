const itemsDiv = document.getElementById("cart-items");
const footerDiv = document.getElementById("cart-footer");

function getCart() {
  const saved = Cookies.get("cart");
  return saved ? JSON.parse(saved) : [];
}

function saveCart(cart) {
  Cookies.set("cart", JSON.stringify(cart), { expires: 7 });
}

// Remove ONLY ONE item with this id (BONUS)
function deleteOne(id) {
  const cart = getCart();
  const index = cart.findIndex(function (item) { return item.id === id; });
  if (index !== -1) {
    cart.splice(index, 1);
  }
  saveCart(cart);
  render();
}

// Empty the whole cart (BONUS)
function clearCart() {
  Cookies.remove("cart");
  render();
}

function render() {
  const cart = getCart();
  itemsDiv.innerHTML = "";
  footerDiv.innerHTML = "";

  // Empty message
  if (cart.length === 0) {
    itemsDiv.innerHTML = `
      <div class="empty">
        <p>You don't have anything picked yet.</p>
        <a class="btn" href="index.html">Start Shopping</a>
      </div>`;
    return;
  }

  // Group duplicates: { id: { item, quantity } }
  const grouped = {};
  cart.forEach(function (item) {
    if (grouped[item.id]) {
      grouped[item.id].quantity++;
    } else {
      grouped[item.id] = { item: item, quantity: 1 };
    }
  });

  let total = 0;
  Object.values(grouped).forEach(function (entry) {
    const item = entry.item;
    const lineTotal = item.price * entry.quantity;
    total += lineTotal;

    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="info">
        <h3>${item.name}</h3>
        <p>$${item.price.toFixed(2)} each</p>
      </div>
      <div class="qty">x ${entry.quantity}</div>
      <div class="line-total">$${lineTotal.toFixed(2)}</div>
      <button class="btn btn-danger">Delete</button>
    `;
    row.querySelector("button").addEventListener("click", function () {
      deleteOne(item.id);
    });
    itemsDiv.appendChild(row);
  });

  footerDiv.innerHTML = `
    <div class="summary">
      <p>Items: <strong>${cart.length}</strong></p>
      <p class="total">Total: $${total.toFixed(2)}</p>
      <button id="clear-btn" class="btn btn-outline">Clear Cart</button>
    </div>`;
  document.getElementById("clear-btn").addEventListener("click", clearCart);
}

render();
