// Sweet Bliss Bakery — Lab Task 1 + Lab Task 2 JavaScript
// Main application logic is kept in this external file and loaded with defer.
const products = [
  {name:"Strawberry Cake",category:"Cakes",price:599,description:"Soft cake layers with strawberry cream.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80"},
  {name:"Chocolate Cupcakes",category:"Desserts",price:199,description:"Fluffy cupcakes with chocolate frosting.",image:"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=700&q=80"},
  {name:"Chocolate Brownies",category:"Desserts",price:149,description:"Rich and fudgy chocolate brownie bites.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
  {name:"Choco Chip Cookies",category:"Cookies",price:99,description:"Golden cookies with chocolate chips.",image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=700&q=80"},
  {name:"Vanilla Donuts",category:"Desserts",price:129,description:"Soft donuts with a vanilla glaze.",image:"https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=80"},
  {name:"Red Velvet Cake",category:"Cakes",price:699,description:"Classic red velvet with creamy frosting.",image:"https://images.unsplash.com/photo-1586788680434-30d324b2d6e3?auto=format&fit=crop&w=700&q=80"}
];
const grid = document.getElementById("productGrid");
const cart = [];

function renderProducts(filter = "All") {
  grid.innerHTML = "";
  products.filter(product => filter === "All" || product.category === filter).forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card animate__animated animate__fadeInUp";
    card.innerHTML = `<img src="${product.image}" alt="${product.name}" loading="lazy"><div class="product-info"><h3>${product.name}</h3><p>${product.description}</p><div class="product-bottom"><span class="product-price">₹${product.price}</span><button class="add-cart" type="button" data-name="${product.name}"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button></div></div>`;
    grid.appendChild(card);
  });
}
function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  const items = document.getElementById("cartItems");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotal").textContent = "₹" + total;
  if (!cart.length) {
    items.innerHTML = '<p class="empty-cart">Your cart is empty. Add a sweet treat to get started! ♡</p>';
    return;
  }
  items.innerHTML = cart.map(item => `<article class="cart-item"><div class="cart-item-info"><strong>${item.name}</strong><span>₹${item.price} each</span></div><div class="cart-item-actions"><button type="button" class="qty-btn" data-action="minus" data-name="${item.name}" aria-label="Decrease quantity">−</button><b>${item.quantity}</b><button type="button" class="qty-btn" data-action="plus" data-name="${item.name}" aria-label="Increase quantity">+</button><button type="button" class="remove-item" data-action="remove" data-name="${item.name}">Remove</button></div></article>`).join("");
}
function showCart() {
  const panel = document.getElementById("cartPanel");
  panel.hidden = false;
  updateCart();
  panel.scrollIntoView({behavior:"smooth", block:"start"});
}

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-cart");
  if (!button) return;
  const product = products.find(item => item.name === button.dataset.name);
  const existing = cart.find(item => item.name === product.name);
  if (existing) existing.quantity += 1;
  else cart.push({...product, quantity:1});
  updateCart();
  document.getElementById("cartMessage").textContent = product.name + " added to your cart! ♡";
});
document.getElementById("cartOpen").addEventListener("click", showCart);
document.getElementById("cartClose").addEventListener("click", () => { document.getElementById("cartPanel").hidden = true; });
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const index = cart.findIndex(item => item.name === button.dataset.name);
  if (index < 0) return;
  if (button.dataset.action === "plus") cart[index].quantity += 1;
  if (button.dataset.action === "minus") cart[index].quantity -= 1;
  if (button.dataset.action === "remove" || cart[index].quantity <= 0) cart.splice(index, 1);
  updateCart();
});
document.getElementById("clearCart").addEventListener("click", () => {
  if (!cart.length) { alert("Your cart is already empty."); return; }
  if (confirm("Are you sure you want to clear all items from your cart?")) {
    cart.length = 0;
    updateCart();
    document.getElementById("cartNote").textContent = "Your cart has been cleared.";
    alert("Your cart is now empty.");
  }
});
document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest(".filter");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.filter);
});

const hour = new Date().getHours();
document.getElementById("greeting").textContent = hour < 12 ? "Good morning! Start your day with something sweet." : hour < 17 ? "Good afternoon! Treat yourself to a little happiness." : "Good evening! Make tonight a little sweeter.";
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("welcomeBtn").addEventListener("click", () => alert("Welcome to Sweet Bliss Bakery! Every bite, a little happiness."));
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("themeToggle").innerHTML = document.body.classList.contains("dark") ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});
const menu = document.getElementById("menuToggle");
const links = document.getElementById("navLinks");
menu.addEventListener("click", () => {
  const opened = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(opened));
});
links.addEventListener("click", event => { if (event.target.matches("a")) { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });
document.querySelectorAll(".external-link").forEach(link => link.addEventListener("click", event => {
  if (!confirm("Do you want to open this external website?")) event.preventDefault();
}));

document.getElementById("promptTreatBtn").addEventListener("click", () => {
  const visitor = prompt("What name should we use for your sweet bakery message?");
  if (visitor === null) return;
  const cleanName = visitor.trim();
  const message = document.getElementById("personalMessage");
  if (!cleanName) {
    message.textContent = "Please enter a name to personalise your message.";
    return;
  }
  message.textContent = `Hi ${cleanName}! Sweet wishes from Sweet Bliss Bakery. Your happiness is our favourite recipe!`;
  alert(`Thank you, ${cleanName}! Your sweet message is ready.`);
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  document.getElementById("nameError").textContent = name.length < 3 ? "Enter at least 3 characters." : "";
  document.getElementById("emailError").textContent = !emailOK ? "Enter a valid email address." : "";
  document.getElementById("messageError").textContent = message.length < 10 ? "Enter at least 10 characters." : "";
  if (name.length >= 3 && emailOK && message.length >= 10) {
    document.getElementById("formStatus").textContent = `Thank you, ${name}! Your enquiry is validated. This demo form does not send data to a server.`;
    alert("Thank you! Your enquiry is valid.");
    event.target.reset();
  } else {
    document.getElementById("formStatus").textContent = "Please correct the highlighted fields.";
  }
});
const back = document.getElementById("backTop");
window.addEventListener("scroll", () => back.classList.toggle("show", window.scrollY > 300));
back.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
renderProducts();
updateCart();
