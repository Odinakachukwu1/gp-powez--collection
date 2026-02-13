// ---------------- CART LOGIC ----------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const count = document.getElementById("cart-count");
    if (count) count.innerText = cart.length;
}
updateCartCount();

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(name + " added to cart!");
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");
    if (!cartItems || !totalEl) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
        totalEl.innerText = "";
        return;
    }

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <p>${item.name} - ₦${item.price} 
            <button onclick="removeItem(${index})">Remove</button></p>
        `;
        cartItems.appendChild(div);
    });

    totalEl.innerText = "Total: ₦" + total;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function confirmPayment() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Payment confirmed! Thank you for shopping.");
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();
    displayCart();
}

// Smooth fade animation on scroll
const sect = document.querySelectorAll(".fade-section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < window.innerHeight - 100){
            section.classList.add("show");
        }
    });
});

// About text slider
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
}, 4000);

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });
    });
});
// Fade-in effect on scroll
const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

sections.forEach(section => {
    observer.observe(section);
});
// Run displayCart automatically when cart page loads
window.onload = function() {
    displayCart();
};