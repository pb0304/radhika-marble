// DOM selection and mobile menu events
const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");
if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
        menu.classList.toggle("show");
        const menuOpen = menu.classList.contains("show");
        if (menuOpen) {
            menuButton.textContent = "×";
            menuButton.setAttribute("aria-expanded", "true");
        } else {
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
    const navLinks = menu.querySelectorAll("a");
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener("click", function () {
            menu.classList.remove("show");
            menuButton.textContent = "☰";
            menuButton.setAttribute("aria-expanded", "false");
        });
    }
}

// Arrays and automatic product selection
const productCategory = document.getElementById("productCategory");
const products = [
    "Granite",
    "Marble",
    "Tiles",
    "Sinks",
    "Bathroom Fittings",
    "Kitchen Fittings",
    "Bathtubs and Whirlpool",
    "General Inquiry"
];
if (productCategory) {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedProduct = urlParams.get("product");
    if (products.includes(selectedProduct)) {
        productCategory.value = selectedProduct;
    }
}

// Form validation and WhatsApp inquiry
const contactForm = document.getElementById("contactForm");
const submitButton = document.getElementById("submitButton");
const formMessage = document.getElementById("formMessage");
if (contactForm && submitButton && formMessage) {
    function showMessage(message) {
        formMessage.textContent = message;
    }
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        showMessage("");
        // Object holding customer details
        const customer = {
            name: document.getElementById("customerName").value.trim(),
            phone: document.getElementById("customerPhone").value.trim(),
            product: productCategory.value,
            contact: document.getElementById("contactPerson").value,
            requirements: document.getElementById("requirements").value.trim()
        };
        if (
            customer.name === "" ||
            customer.phone === "" ||
            customer.product === "" ||
            customer.contact === "" ||
            customer.requirements === ""
        ) {
            showMessage("Please complete all the required fields.");
            return;
        }
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(customer.phone)) {
            showMessage("Please enter a valid 10-digit mobile number.");
            return;
        }
        if (!products.includes(customer.product)) {
            showMessage("Please select a valid product category.");
            return;
        }
        if (
            customer.contact !== "918171039955" &&
            customer.contact !== "919837654004"
        ) {
            showMessage("Please select a valid contact person.");
            return;
        }
        // Build the message using strings
        const message =
            "Hello Radhika Marble And Granite,\n\n" +
            "I would like to make a product inquiry.\n\n" +
            "Name: " + customer.name + "\n" +
            "Phone: " + customer.phone + "\n" +
            "Product: " + customer.product + "\n\n" +
            "Requirements:\n" + customer.requirements + "\n\n" +
            "Thank you.";
        // Encode the message for the URL
        const whatsappLink =
            "https://wa.me/" +
            customer.contact +
            "?text=" +
            encodeURIComponent(message);
        window.open(whatsappLink, "_blank", "noopener");
    });
    submitButton.disabled = false;
}
