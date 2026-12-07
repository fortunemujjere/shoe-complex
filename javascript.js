function setupWhatsAppShareLinks() {
    const shareLinks = document.querySelectorAll("[data-whatsapp-share]");
    if (shareLinks.length === 0) {
        return;
    }

    const message = "Check out Fort Roota Shoe Store: " + window.location.href;
    const shareUrl = "https://wa.me/?text=" + encodeURIComponent(message);

    shareLinks.forEach(function (link) {
        link.href = shareUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.hidden = false;
    });
}

setupWhatsAppShareLinks();
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");
if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}
const shoeFinder = document.getElementById("shoeFinder");
if (shoeFinder) {
    shoeFinder.addEventListener("submit", function (event) {
        event.preventDefault();

        const occasion = shoeFinder.elements.occasion.value;
        const style = shoeFinder.elements.style.value;
        let title = "";
        let text = "";
        let link = "collection.html";

        if (occasion === "work") {
            title = "Oxford Executive";
            text = "A polished choice for meetings, formal occasions and all-day professional wear.";
        } else if (occasion === "active") {
            if (style === "dark") {
                title = "New Balance 9060";
                text = "A supportive comfort trainer for walking, travel and busy days.";
            } else {
                title = "Nike Air Blue";
                text = "A responsive blue trainer for active days and an energetic everyday look.";
            }
        } else if (style === "classic") {
            title = "Timberland Classic";
            text = "A durable, classic boot for dependable everyday style and changing weather.";
        } else {
            title = "Adidas Samba Classic";
            text = "A versatile everyday shoe that pairs easily with casual outfits.";
        }

        const result = document.getElementById("finderResult");
        document.getElementById("finderResultTitle").textContent = title;
        document.getElementById("finderResultText").textContent = text;
        document.getElementById("finderResultLink").setAttribute("href", link);
        result.hidden = false;
    });
}
const sizes = [["38", 0], ["39", 2], ["40", 4], ["41", 6], ["42", 8]];
const products = [
    {
        id: "adidas",
        name: "Adidas Samba Classic",
        image: "images/addidas.webp.webp",
        alt: "Adidas Samba style shoe",
        basePrice: 50,
        colors: [["White", 0], ["Black", 3], ["Blue", 5]]
    },
    {
        id: "oxford",
        name: "Oxford Executive",
        image: "images/oxford.webp.webp",
        alt: "Brown leather Oxford executive shoe",
        basePrice: 120,
        colors: [["Brown", 0], ["Cream", 5], ["Black", 8]]
    },
    {
        id: "newbalance",
        name: "New Balance 9060",
        image: "images/9060.webp.webp",
        alt: "New Balance 9060 comfort trainer",
        basePrice: 80,
        colors: [["White", 0], ["Grey", 4], ["Black", 6]]
    },
    {
        id: "nike",
        name: "Nike Air Blue",
        image: "images/luca-merz-vicBpziWOPg-unsplash.jpg",
        alt: "Blue Nike trainer",
        basePrice: 95,
        colors: [["Blue", 0], ["White", 4], ["Black", 6]]
    },
    {
        id: "timberland",
        name: "Timberland Classic",
        image: "images/hamza-ali-rAkB3se5Ww4-unsplash.jpg",
        alt: "Grey and red rugged outdoor shoe",
        basePrice: 150,
        colors: [["Brown", 0], ["Grey", 5], ["Black", 8]]
    }
];

const productList = document.getElementById("productList");
const productTemplate = document.getElementById("productTemplate");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
let grandTotal = 0;

function addOptions(select, choices) {
    choices.forEach(function (choice) {
        const label = choice[0];
        const charge = choice[1];
        const option = document.createElement("option");
        option.value = String(charge);
        option.textContent = charge ? label + " (+$" + charge + ")" : label;
        select.appendChild(option);
    });
}

function renderProduct(product) {
    const form = productTemplate.content.firstElementChild.cloneNode(true);
    const image = form.querySelector("img");
    const sizeSelect = form.querySelector(".size");
    const colorSelect = form.querySelector(".color");
    const quantityInput = form.querySelector(".pairs");

    form.dataset.product = product.name;
    form.dataset.basePrice = product.basePrice;
    form.querySelector("h3").textContent = product.name;
    form.querySelector(".price").textContent = "Base price: $" + product.basePrice;
    image.src = product.image;
    image.alt = product.alt;

    sizeSelect.id = product.id + "-size";
    form.querySelector(".size-label").htmlFor = sizeSelect.id;
    colorSelect.id = product.id + "-color";
    form.querySelector(".color-label").htmlFor = colorSelect.id;
    quantityInput.id = product.id + "-pairs";
    form.querySelector(".pairs-label").htmlFor = quantityInput.id;

    addOptions(sizeSelect, sizes);
    addOptions(colorSelect, product.colors);
    productList.appendChild(form);
    setupProductForm(form);
}

function setupProductForm(form) {
    const quantityInput = form.querySelector(".pairs");
    quantityInput.addEventListener("input", function () {
        quantityInput.setCustomValidity("");
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const quantity = quantityInput.valueAsNumber;
        const validQuantity = Number.isInteger(quantity) && quantity > 0;
        quantityInput.setCustomValidity(validQuantity ? "" : "Enter a whole number greater than zero.");
        if (!form.reportValidity()) {
            return;
        }
        addToCart(form, quantity);
    });
}

function addToCart(form, quantity) {
    const productName = form.dataset.product;
    const basePrice = Number(form.dataset.basePrice);
    const sizeElement = form.querySelector(".size");
    const colorElement = form.querySelector(".color");
    const sizeCharge = Number(sizeElement.value);
    const colorCharge = Number(colorElement.value);
    const selectedSize = sizeElement.options[sizeElement.selectedIndex].text;
    const selectedColor = colorElement.options[colorElement.selectedIndex].text;
    const lineTotal = (basePrice + sizeCharge + colorCharge) * quantity;

    const row = document.createElement("tr");
    const values = [
        productName,
        "Size " + selectedSize + ", " + selectedColor,
        String(quantity),
        "$" + lineTotal.toFixed(2)
    ];

    values.forEach(function (value) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    const actionCell = document.createElement("td");
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-btn";
    removeButton.textContent = "X";
    removeButton.setAttribute("aria-label", "Remove " + productName);
    actionCell.appendChild(removeButton);
    row.appendChild(actionCell);
    cartItems.appendChild(row);

    grandTotal += lineTotal;
    updateTotal();

    removeButton.addEventListener("click", function () {
        grandTotal -= lineTotal;
        row.remove();
        updateTotal();
    });
}

function updateTotal() {
    document.getElementById("total").textContent = grandTotal.toFixed(2);
    cartEmpty.hidden = cartItems.rows.length > 0;
}

if (productList && productTemplate && cartItems) {
    products.forEach(renderProduct);
}
const contactForm = document.querySelector("form[name='contact']");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const status = document.getElementById("formStatus");
        status.textContent = "Sending...";

        const formData = new URLSearchParams();
        new FormData(contactForm).forEach(function (value, key) {
            formData.append(key, value);
        });

        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: formData.toString()
        }).then(function (response) {
            if (response.ok) {
                contactForm.reset();
                status.textContent = "Thank you. Your message has been sent to Fort Roota.";
            } else {
                status.textContent = "The message could not be sent. Please try again.";
            }
        }).catch(function () {
            status.textContent = "The message could not be sent. Please try again.";
        });
    });
}
