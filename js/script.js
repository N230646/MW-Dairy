const products = [
  { name: "Fresh Cow Milk", description: "Daily-use milk with a smooth, fresh taste.", price: 60, unit: "1 Litre", category: "Milk", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=700&q=80" },
  { name: "Creamy Curd", description: "A delicious everyday companion for meals.", price: 35, unit: "500 g", category: "Dairy", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80" },
  { name: "Fresh Paneer", description: "Soft paneer for curries, snacks and meals.", price: 90, unit: "200 g", category: "Dairy", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80" },
  { name: "Pure Ghee", description: "A rich flavourful addition to your cooking.", price: 160, unit: "200 ml", category: "Dairy", image: "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?auto=format&fit=crop&w=700&q=80" },
  { name: "Fresh Butter", description: "Creamy butter for toast and cooking.", price: 55, unit: "100 g", category: "Dairy", image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=700&q=80" },
  { name: "Flavoured Milk", description: "A chilled, tasty treat for your day.", price: 30, unit: "200 ml", category: "Milk", image: "https://images.unsplash.com/photo-1576186726115-4d51596775d1?auto=format&fit=crop&w=700&q=80" }
];

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartMessage = document.getElementById("cartMessage");
let cartItems = 0;

// Generate product cards from an array using a loop.
products.forEach((product, index) => {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" loading="lazy">
    <div class="product-info">
      <h3>${product.name}</h3>
      <p>${product.description} (${product.unit})</p>
      <div class="product-bottom">
        <span class="product-price">₹${product.price}</span>
        <button class="add-button" type="button" data-index="${index}">Add to Cart</button>
      </div>
    </div>`;
  productGrid.appendChild(card);
});

productGrid.addEventListener("click", (event) => {
  if (event.target.classList.contains("add-button")) {
    const selectedProduct = products[Number(event.target.dataset.index)];
    cartItems++;
    cartCount.textContent = `Cart (${cartItems})`;
    cartMessage.textContent = `${selectedProduct.name} added to your cart.`;
  }
});

// Time-based greeting in the hero.
const hour = new Date().getHours();
let greeting = "Welcome! Fresh goodness is ready for you.";
if (hour < 12) greeting = "Good morning! Start your day with fresh goodness.";
else if (hour < 17) greeting = "Good afternoon! Enjoy something fresh today.";
else greeting = "Good evening! Bring home dairy goodness.";
document.getElementById("greeting").textContent = greeting;

// Insert the current year automatically.
document.getElementById("year").textContent = new Date().getFullYear();

// Dark and light theme toggle.
const themeButton = document.getElementById("themeButton");
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeButton.textContent = document.body.classList.contains("dark") ? "☀" : "☾";
});

// Mobile navigation menu.
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Enquiry form validation.
const enquiryForm = document.getElementById("enquiryForm");
enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("formSuccess").textContent = "";

  if (name.length < 3) {
    document.getElementById("nameError").textContent = "Name must contain at least 3 characters.";
    valid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message must contain at least 10 characters.";
    valid = false;
  }
  if (valid) {
    document.getElementById("formSuccess").textContent = "Thank you! Your enquiry has been validated.";
    alert("Thank you for contacting Milky Way Dairy!");
    enquiryForm.reset();
  }
});

// Confirm before opening external links.
document.querySelectorAll(".external-link").forEach(link => {
  link.addEventListener("click", (event) => {
    const shouldContinue = confirm("You are leaving the Milky Way Dairy website. Continue?");
    if (!shouldContinue) event.preventDefault();
  });
});

// Welcome pop-up once when the page loads.
if (!sessionStorage.getItem("milkyWayWelcomed")) {
  alert("Welcome to Milky Way Dairy!");
  sessionStorage.setItem("milkyWayWelcomed", "yes");
}

// Show Back to Top button only after scrolling 300px.
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 300);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//Background music control
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

if (music && musicButton) {
  musicButton.addEventListener("click", function(){
    if (music.paused) {
      music.play();
      musicButton.textContent = "Turn Music Off";
  }
  else { 
    music.pause();
    musicButton.textContent = "Turn Music On";
  }
});
}

const promptButton=document.getElementById("promptButton");
if(promptButton){
  promptButton.addEventListener("click", function(){
    const visitor=prompt("Please enter your name:");
    if(visitor&&visitor.trim()!==""){
      alert(`Welcome,"+ visitor+"!");}
        else{
          alert("please enter your name");}
      });
      }
    
