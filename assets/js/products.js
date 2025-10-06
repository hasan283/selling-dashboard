// Product data
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        description: "Latest flagship smartphone with A17 Pro chip and titanium design",
        price: 1199,
        image: "./assets/images/products/iPhone16ProMax.jpg"
    },
    {
        id: 2,
        name: "MacBook Pro M3",
        description: "Powerful laptop with M3 chip for professional workflow",
        price: 1999,
        image: "./assets/images/products/macbookProM3.jpg"
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        description: "Premium noise-canceling wireless headphones",
        price: 399,
        image: "./assets/images/products/SonyWH-1000XM5.jpg"
    },
    {
        id: 4,
        name: "Mechanical Gaming Keyboard",
        description: "RGB backlit mechanical keyboard for gaming enthusiasts",
        price: 149,
        image: "./assets/images/products/Mechanical-Gaming-Keyboard.jpg"
    },
    {
        id: 5,
        name: "Samsung 4K Smart TV",
        description: "65-inch QLED smart TV with HDR and streaming apps",
        price: 899,
        image: "./assets/images/products/samsung4KSmartTv.jpg"
    },
    {
        id: 6,
        name: "LG Front Load Washer",
        description: "Energy-efficient washing machine with smart connectivity",
        price: 699,
        image: "./assets/images/products/LG-Front-Load-Washer.jpg"
    },
    {
        id: 7,
        name: "iPad Air M2",
        description: "Versatile tablet perfect for creativity and productivity",
        price: 599,
        image: "./assets/images/products/iPad-Air-M2.jpg"
    },
    {
        id: 8,
        name: "Gaming Mouse Pro",
        description: "High-precision wireless gaming mouse with customizable buttons",
        price: 89,
        image: "./assets/images/products/gaming-mouse-pro.jpg"
    },
    {
        id: 9,
        name: "Nintendo Switch OLED",
        description: "Portable gaming console with vibrant OLED display",
        price: 349,
        image: "./assets/images/products/Nintendo-Switch-OLED.jpg"
    }
];

let filteredProducts = [...products];

// Render products
function renderProducts(productsToRender) {
    const container = document.getElementById('productsContainer');
    const noProductsMessage = document.getElementById('noProductsMessage');

    if (productsToRender.length === 0) {
        container.innerHTML = '';
        noProductsMessage.style.display = 'block';
        return;
    }

    noProductsMessage.style.display = 'none';

    container.innerHTML = productsToRender.map(product => `
                <div class="product-item">
                    <div class="product-card position-relative">
                        <button class="close-btn" onclick="removeProduct(${product.id})">
                            <i class="fas fa-times"></i>
                        </button>
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                        <div class="product-content">
                            <h5 class="product-title">${product.name}</h5>
                            <p class="product-description">${product.description}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <span class="product-price">$${product.price}</span>
                                <button class="addCart-btn">Buy Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
}

// Search functionality
function searchProducts(query) {
    if (!query.trim()) {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
        );
    }
    renderProducts(filteredProducts);
}

// Remove product
function removeProduct(productId) {
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex > -1) {
        products.splice(productIndex, 1);
        searchProducts(document.getElementById('searchInput').value);
    }
}

// Event listeners
document.getElementById('searchInput').addEventListener('input', (e) => {
    searchProducts(e.target.value);
});

// Animate elements on scroll
function animateOnScroll() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';

        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setTimeout(animateOnScroll, 100);
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        } else {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        }
    });
});