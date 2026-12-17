// Products for sale
const products = [
  { id: 1, name: "Latte",             price: 4.50, image: "images/coffee.svg" },
  { id: 2, name: "Butter Croissant",  price: 3.25, image: "images/croissant.svg" },
  { id: 3, name: "Strawberry Cake",   price: 6.75, image: "images/cake.svg" },
  { id: 4, name: "Glazed Donut",      price: 2.50, image: "images/donut.svg" },
  { id: 5, name: "Turkey Sandwich",   price: 8.00, image: "images/sandwich.svg" },
  { id: 6, name: "Choc Chip Cookie",  price: 2.00, image: "images/cookie.svg" }
];

// Read the cart cookie. If it doesn't exist yet, return an empty array
// (this is what stops a refresh from resetting the cart to 1 item)
function getCart() {
  const saved = Cookies.get("cart");
  return saved ? JSON.parse(saved) : [];
}

function saveCart(cart) {
  Cookies.set("cart", JSON.stringify(cart), { expires: 7 });
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = getCart().length;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}

// Add a clicked product to the cart array
function addToCart(product) {
  const cart = getCart();       // load existing items first
  cart.push(product);           // add the new object
  saveCart(cart);               // save the whole array back
  updateCartCount();
  showToast(product.name + " added to cart");
}

// Build the product cards
const grid = document.getElementById("product-grid");
products.forEach(function (product) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p class="price">$${product.price.toFixed(2)}</p>
    <button class="btn">Add to Cart</button>
  `;
  card.querySelector("button").addEventListener("click", function () {
    addToCart(product);
  });
  grid.appendChild(card);
});

updateCartCount();
