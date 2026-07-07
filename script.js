// Sign In Button
const signInBtn = document.getElementById("signin");

signInBtn.addEventListener("click", () => {
    alert("Welcome to Netflix Clone!");
});

// Get Started Button
const startBtn = document.getElementById("start");

startBtn.addEventListener("click", () => {
    alert("Enjoy Unlimited Movies & TV Shows!");
});

// FAQ Toggle
const faqButtons = document.querySelectorAll(".faq-btn");

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const answer = button.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
            button.textContent = button.textContent.replace("−", "");
        } else {
            answer.style.display = "block";
            button.textContent = "− " + button.textContent.replace("−", "");
        }

    });
});

// Card Hover Animation
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
    });

});

// Navbar Background on Scroll
window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "rgba(0,0,0,0.9)";
    } else {
        header.style.background = "transparent";
    }

});
