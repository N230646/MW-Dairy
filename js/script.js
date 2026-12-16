
const products = [
    {
        name: "Fresh Cow Milk",
        description: "Daily-use milk with a smooth, fresh taste.",
        price: 60,
        unit: "1 Litre",
        category: "Milk",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Creamy Curd",
        description: "Fresh and delicious curd for everyday meals.",
        price: 35,
        unit: "500 g",
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1571212515416-fef01fc43637?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Fresh Paneer",
        description: "Soft and fresh paneer for tasty recipes.",
        price: 90,
        unit: "200 g",
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80"
    },

    {
        name: "Pure Ghee",
        description: "Rich aroma and traditional dairy goodness.",
        price: 160,
        unit: "200 ml",
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1630914441934-a29b6f8a3a14?auto=format&fit=crop&w=600&q=80"
    }
];


// ===================================
// 2. DISPLAY PRODUCT CARDS
// ===================================

const productGrid = document.getElementById("productGrid");

let cart = [];

function displayProducts() {

    productGrid.innerHTML = "";

    products.forEach(function(product, index) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">

                    <span class="product-price">
                        ₹${product.price} / ${product.unit}
                    </span>

                    <button class="add-button" data-index="${index}">
                        Add to Cart
                    </button>

                </div>

            </div>
        `;

        productGrid.appendChild(card);

    });

}

displayProducts();


// ===================================
// 3. ADD TO CART
// ===================================

const cartCount = document.getElementById("cartCount");

const cartMessage = document.getElementById("cartMessage");

productGrid.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-button")) {

        const index = Number(event.target.dataset.index);

        const selectedProduct = products[index];

        cart.push(selectedProduct);

        cartCount.textContent = "Cart (" + cart.length + ")";

        cartMessage.textContent =
            selectedProduct.name + " added to your cart!";

    }

});


// ===================================
// 4. DARK AND LIGHT THEME
// ===================================

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀";

    } else {

        themeButton.textContent = "☾";

    }

});


// ===================================
// 5. MOBILE NAVIGATION
// ===================================

const menuButton = document.getElementById("menuButton");

const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function() {

    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);

    menuButton.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.textContent = "☰";

    });

});


// ===================================
// 6. WELCOME ALERT
// ===================================

const welcomeButton = document.getElementById("welcomeButton");

welcomeButton.addEventListener("click", function() {

    alert("Welcome to Milky Way Dairy!");

});


// ===================================
// 7. NAME PROMPT
// ===================================

const promptButton = document.getElementById("promptButton");

promptButton.addEventListener("click", function() {

    let username = prompt("Please enter your name:");

    if (username && username.trim() !== "") {

        alert("Welcome to Milky Way Dairy, " + username.trim() + "!");

        document.getElementById("greeting").textContent =
            "Welcome, " + username.trim() + "! Fresh goodness is ready for you.";

    } else if (username !== null) {

        alert("Please enter a valid name.");

    }

});


// ===================================
// 8. AUDIO PLAY AND PAUSE
// ===================================

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", async function() {

    if (music.paused) {

        try {

            await music.play();

            musicButton.textContent = "Turn Music Off";

        } catch (error) {

            alert("Unable to play music. Please check your audio file.");

        }

    } else {

        music.pause();

        musicButton.textContent = "Turn Music On";

    }

});


// Keep button text in sync with audio controls

music.addEventListener("play", function() {
    musicButton.textContent = "Turn Music Off";
});

music.addEventListener("pause", function() {
    musicButton.textContent = "Turn Music On";
});


// ===================================
// 9. ENQUIRY FORM VALIDATION
// ===================================

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Error elements

    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const messageError = document.getElementById("messageError");

    const formSuccess = document.getElementById("formSuccess");


    // Clear previous errors

    nameError.textContent = "";

    emailError.textContent = "";

    messageError.textContent = "";

    formSuccess.textContent = "";


    let isValid = true;


    // Name validation

    if (name === "") {

        nameError.textContent = "Please enter your name.";

        isValid = false;

    }


    // Email validation

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        emailError.textContent = "Please enter your email.";

        isValid = false;

    } else if (!emailPattern.test(email)) {

        emailError.textContent = "Please enter a valid email address.";

        isValid = false;

    }


    // Message validation

    if (message === "") {

        messageError.textContent = "Please enter your message.";

        isValid = false;

    }


    // Successful validation

    if (isValid) {

        formSuccess.textContent =
            "Thank you, " + name + "! Your enquiry has been validated.";

        enquiryForm.reset();

    }

});


// ===================================
// 10. BACK TO TOP BUTTON
// ===================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===================================
// 11. CURRENT YEAR IN FOOTER
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ===================================
// 12. WELCOME GREETING
// ===================================

const currentHour = new Date().getHours();

if (currentHour < 12) {

    document.getElementById("greeting").textContent =
        "Good Morning! Fresh goodness is ready for you.";

} else if (currentHour < 17) {

    document.getElementById("greeting").textContent =
        "Good Afternoon! Fresh goodness is ready for you.";

} else {

    document.getElementById("greeting").textContent =
        "Good Evening! Fresh goodness is ready for you.";

}
