// Scroll smoothly to the products section
function scrollToProducts() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// Example cart interaction (basic)
const buttons = document.querySelectorAll(".product-card button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Item added to cart!");
    });
});
