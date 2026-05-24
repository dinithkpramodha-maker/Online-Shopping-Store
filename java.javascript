/* ===================================
   Dinith Store - eCommerce JavaScript
   =================================== */

// ===================================
// Product Data
// ===================================
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        category: "Smartphones",
        price: 1099,
        oldPrice: 1299,
        discount: 15,
        rating: 4.9,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
        description: "Experience the ultimate smartphone with titanium design, A17 Pro chip, and an advanced camera system."
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        category: "Smartphones",
        price: 1199,
        oldPrice: 1399,
        discount: 14,
        rating: 4.8,
        reviews: 96,
        image: "https://images.unsplash.com/photo-1610945265078-3858a0828671?w=500&q=80",
        description: "The most powerful Galaxy yet with AI features, S Pen, and a 200MP camera."
    },
    {
        id: 3,
        name: "MacBook Pro 16 M3",
        category: "Laptops",
        price: 2499,
        oldPrice: 2799,
        discount: 11,
        rating: 4.9,
        reviews: 84,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80",
        description: "Supercharged by M3 Max chip for extreme performance and amazing battery life."
    },
    {
        id: 4,
        name: "Dell XPS 15 OLED",
        category: "Laptops",
        price: 1899,
        oldPrice: 2199,
        discount: 14,
        rating: 4.7,
        reviews: 62,
        image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?w=500&q=80",
        description: "Stunning 3.5K OLED display paired with Intel Core i9 performance in a premium design."
    },
    {
        id: 5,
        name: "Sony WH-1000XM5",
        category: "Headphones",
        price: 348,
        oldPrice: 399,
        discount: 13,
        rating: 4.8,
        reviews: 215,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        description: "Industry-leading noise cancellation with exceptional sound quality and comfort."
    },
    {
        id: 6,
        name: "AirPods Pro 2nd Gen",
        category: "Headphones",
        price: 229,
        oldPrice: 249,
        discount: 8,
        rating: 4.7,
        reviews: 340,
        image: "https://images.unsplash.com/photo-1572569028738-411a197b84c3?w=500&q=80",
        description: "Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio."
    },
    {
        id: 7,
        name: "Apple Watch Ultra 2",
        category: "Watches",
        price: 799,
        oldPrice: 899,
        discount: 11,
        rating: 4.9,
        reviews: 76,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        description: "The most rugged and capable Apple Watch for endurance, exploration, and adventure."
    },
    {
        id: 8,
        name: "Samsung Galaxy Watch 6",
        category: "Watches",
        price: 299,
        oldPrice: 369,
        discount: 19,
        rating: 4.5,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80",
        description: "Your journey towards health starts here with body composition analysis and sleep coaching."
    },
    {
        id: 9,
        name: "Nike Air Max Dn",
        category: "Shoes",
        price: 150,
        oldPrice: 190,
        discount: 21,
        rating: 4.6,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
        description: "Dynamic Air technology delivers an unbelievably comfortable sensation with every step."
    },
    {
        id: 10,
        name: "Adidas Ultraboost Light",
        category: "Shoes",
        price: 180,
        oldPrice: 230,
        discount: 22,
        rating: 4.7,
        reviews: 134,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80",
        description: "30% lighter BOOST material for epic energy return and ultimate comfort."
    },
    {
        id: 11,
        name: "Premium Leather Jacket",
        category: "Fashion",
        price: 199,
        oldPrice: 349,
        discount: 43,
        rating: 4.4,
        reviews: 56,
        image: "https://images.unsplash.com/photo-1551028919-ac76c9085d8f?w=500&q=80",
        description: "Genuine leather jacket with quilted lining for a timeless, rugged style."
    },
    {
        id: 12,
        name: "Summer Floral Dress",
        category: "Fashion",
        price: 49,
        oldPrice: 89,
        discount: 45,
        rating: 4.3,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80",
        description: "Lightweight, breathable fabric with a beautiful floral print for the perfect summer look."
    }
];

// ===================================
// State Management
// ===================================
let cart = JSON.parse(localStorage.getItem('dinithCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('dinithWishlist')) || [];
let currentCategory = 'All';
let searchQuery = '';
let currentSlide = 0;
let slideInterval;

// ===================================
// DOM Elements
// ===================================
const elements = {
    loader: document.getElementById('loader'),
    navbar: document.getElementById('navbar'),
    cartBtn: document.getElementById('cartBtn'),
    cartSidebar: document.getElementById('cartSidebar'),
    cartOverlay: document.getElementById('cartOverlay'),
    closeCart: document.getElementById('closeCart'),
    cartItems: document.getElementById('cartItems'),
    cartBadge: document.getElementById('cartBadge'),
    cartTotal: document.getElementById('cartTotal'),
    cartFooter: document.getElementById('cartFooter'),
    productsGrid: document.getElementById('productsGrid'),
    filterButtons: document.getElementById('filterButtons'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    themeToggle: document.getElementById('themeToggle'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileMenu: document.getElementById('mobileMenu'),
    productModal: document.getElementById('productModal'),
    productModalOverlay: document.getElementById('productModalOverlay'),
    closeProductModal: document.getElementById('closeProductModal'),
    modalContent: document.getElementById('modalContent'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutModalOverlay: document.getElementById('checkoutModalOverlay'),
    closeCheckout: document.getElementById('closeCheckout'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutBody: document.getElementById('checkoutBody'),
    checkoutSuccess: document.getElementById('checkoutSuccess'),
    continueShopping: document.getElementById('continueShopping'),
    checkoutSummary: document.getElementById('checkoutSummary'),
    toastContainer: document.getElementById('toastContainer'),
    scrollTop: document.getElementById('scrollTop'),
    sliderDots: document.getElementById('sliderDots'),
    contactForm: document.getElementById('contactForm'),
    newsletterForm: document.getElementById('newsletterForm')
};

// ===================================
// Initialization
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initTheme();
    renderProducts();
    renderCart();
    initSlider();
    initEventListeners();
    initScrollEffects();
});

// ===================================
// Loader
// ===================================
function initLoader() {
    setTimeout(() => {
        elements.loader.classList.add('hidden');
    }, 1500);
}

// ===================================
// Theme Toggle (Dark/Light Mode)
// ===================================
function initTheme() {
    const savedTheme = localStorage.getItem('dinithTheme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon(true);
    }
}

function toggleDarkMode() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('dinithTheme', 'light');
        updateThemeIcon(false);
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('dinithTheme', 'dark');
        updateThemeIcon(true);
    }
}

function updateThemeIcon(isDark) {
    const icon = elements.themeToggle.querySelector('i');
    icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

// ===================================
// Product Rendering
// ===================================
function renderProducts() {
    let filtered = products;

    // Category filter
    if (currentCategory !== 'All') {
        filtered = filtered.filter(p => p.category === currentCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(q) || 
            p.category.toLowerCase().includes(q)
        );
    }

    if (filtered.length === 0) {
        elements.productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 20px; opacity: 0.3;"></i>
                <h3>No products found</h3>
                <p>Try adjusting your search or filter criteria.</p>
            </div>
        `;
        return;
    }

    elements.productsGrid.innerHTML = filtered.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    const isWishlisted = wishlist.includes(product.id);
    const stars = getStarHTML(product.rating);

    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="discount-badge">-${product.discount}%</span>
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Add to wishlist">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="quick-view" onclick="openProductModal(${product.id})">Quick View</button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${stars}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    <span class="old-price">$${product.oldPrice}</span>
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `;
}

function getStarHTML(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            html += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
            html += '<i class="fas fa-star-half-alt"></i>';
        } else {
            html += '<i class="far fa-star"></i>';
        }
    }
    return html;
}

// ===================================
// Filtering & Search
// ===================================
function filterProducts(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });

    renderProducts();
}

function searchProducts() {
    searchQuery = elements.searchInput.value;
    renderProducts();
}

// ===================================
// Cart Functionality
// ===================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    saveCart();
    renderCart();
    showToast(`${product.name} added to cart!`, 'success');
    updateCartBadge();

    // Open cart sidebar automatically for better UX
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartBadge();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    renderCart();
    updateCartBadge();
}

function renderCart() {
    if (cart.length === 0) {
        elements.cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet.</p>
            </div>
        `;
        elements.cartFooter.style.display = 'none';
        return;
    }

    elements.cartFooter.style.display = 'block';
    elements.cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}">
                <div class="cart-item-details">
                    <h4>${product.name}</h4>
                    <div class="cart-item-price">$${product.price}</div>
                    <div class="cart-item-actions">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    calculateTotal();
}

function calculateTotal() {
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);

    elements.cartTotal.textContent = `$${total.toFixed(2)}`;
}

function saveCart() {
    localStorage.setItem('dinithCart', JSON.stringify(cart));
}

function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartBadge.textContent = count;
    elements.cartBadge.style.display = count > 0 ? 'flex' : 'none';
}

function openCart() {
    elements.cartSidebar.classList.add('active');
    elements.cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    elements.cartSidebar.classList.remove('active');
    elements.cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// Wishlist Functionality
// ===================================
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast(`${product.name} removed from wishlist`, 'info');
    } else {
        wishlist.push(productId);
        showToast(`${product.name} added to wishlist!`, 'success');
    }

    localStorage.setItem('dinithWishlist', JSON.stringify(wishlist));
    renderProducts(); // Re-render to update heart icons
}

// ===================================
// Product Modal
// ===================================
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const stars = getStarHTML(product.rating);
    const isWishlisted = wishlist.includes(productId);

    elements.modalContent.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-details">
            <h2>${product.name}</h2>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${product.reviews} reviews)</span>
            </div>
            <div class="modal-price">
                $${product.price}
                <span class="old-price">$${product.oldPrice}</span>
            </div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="btn btn-secondary" onclick="toggleWishlist(${product.id})">
                    <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i> ${isWishlisted ? 'Wishlisted' : 'Wishlist'}
                </button>
            </div>
            <div class="modal-meta">
                <span><i class="fas fa-tag"></i> Category: ${product.category}</span>
                <span><i class="fas fa-truck"></i> Free Shipping</span>
                <span><i class="fas fa-shield-alt"></i> 1 Year Warranty</span>
                <span><i class="fas fa-undo"></i> 30-Day Returns</span>
            </div>
        </div>
    `;

    elements.productModal.classList.add('active');
    elements.productModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProductModalFn() {
    elements.productModal.classList.remove('active');
    elements.productModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ===================================
// Checkout
// ===================================
function openCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    // Generate order summary
    const subtotal = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    
    const shipping = subtotal > 500 ? 0 : 25;
    const total = subtotal + shipping;

    elements.checkoutSummary.innerHTML = `
        <div class="summary-row">
            <span>Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
        <div class="summary-row">
            <span>Shipping</span>
            <span>${shipping === 0 ? 'Free' : '$' + shipping.toFixed(2)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>$${total.toFixed(2)}</span>
        </div>
    `;

    elements.checkoutModal.classList.add('active');
    elements.checkoutModalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutFn() {
    elements.checkoutModal.classList.remove('active');
    elements.checkoutModalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset checkout form state
    setTimeout(() => {
        elements.checkoutBody.style.display = 'block';
        elements.checkoutSuccess.style.display = 'none';
        elements.checkoutForm.reset();
    }, 300);
}

function handleCheckout(e) {
    e.preventDefault();
    
    // Simulate processing
    const btn = elements.checkoutForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;

    setTimeout(() => {
        elements.checkoutBody.style.display = 'none';
        elements.checkoutSuccess.style.display = 'block';
        
        // Clear cart after successful order
        cart = [];
        saveCart();
        renderCart();
        updateCartBadge();
        
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 2000);
}

// ===================================
// Toast Notifications
// ===================================
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        info: 'fa-info-circle'
    };

    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;

    elements.toastContainer.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.4s ease forwards';
        setTimeout(() => toast.remove(), 400);
    }, 4000);
}

// ===================================
// Hero Slider
// ===================================
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        showSlide((currentSlide + 1) % slides.length);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
    });

    // Auto slide
    slideInterval = setInterval(nextSlide, 5000);

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }
}

// ===================================
// Scroll Effects
// ===================================
function initScrollEffects() {
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            elements.navbar.classList.add('scrolled');
        } else {
            elements.navbar.classList.remove('scrolled');
        }

        // Scroll to top button
        if (window.scrollY > 500) {
            elements.scrollTop.classList.add('visible');
        } else {
            elements.scrollTop.classList.remove('visible');
        }
    });

    // Scroll to top
    elements.scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===================================
// Event Listeners
// ===================================
function initEventListeners() {
    // Cart
    elements.cartBtn.addEventListener('click', openCart);
    elements.closeCart.addEventListener('click', closeCartSidebar);
    elements.cartOverlay.addEventListener('click', closeCartSidebar);

    // Product Modal
    elements.closeProductModal.addEventListener('click', closeProductModalFn);
    elements.productModalOverlay.addEventListener('click', closeProductModalFn);

    // Checkout
    elements.checkoutBtn.addEventListener('click', () => {
        closeCartSidebar();
        setTimeout(openCheckout, 300);
    });
    elements.closeCheckout.addEventListener('click', closeCheckoutFn);
    elements.checkoutModalOverlay.addEventListener('click', closeCheckoutFn);
    elements.checkoutForm.addEventListener('submit', handleCheckout);
    elements.continueShopping.addEventListener('click', closeCheckoutFn);

    // Theme
    elements.themeToggle.addEventListener('click', toggleDarkMode);

    // Mobile Menu
    elements.mobileMenuBtn.addEventListener('click', () => {
        elements.mobileMenu.classList.toggle('active');
        const icon = elements.mobileMenuBtn.querySelector('i');
        icon.className = elements.mobileMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            elements.mobileMenu.classList.remove('active');
            elements.mobileMenuBtn.querySelector('i').className = 'fas fa-bars';
        });
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => filterProducts(btn.dataset.filter));
    });

    // Category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterProducts(category);
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Search
    elements.searchBtn.addEventListener('click', searchProducts);
    elements.searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchProducts();
    });

    // Contact Form
    elements.contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully! We will contact you soon.', 'success');
        elements.contactForm.reset();
    });

    // Newsletter
    elements.newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thank you for subscribing to our newsletter!', 'success');
        elements.newsletterForm.reset();
    });

    // Keyboard accessibility for modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartSidebar();
            closeProductModalFn();
            closeCheckoutFn();
        }
    });
}

// ===================================
// Expose functions to window for inline onclick handlers
// ===================================
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleWishlist = toggleWishlist;
window.openProductModal = openProductModal;
window.filterProducts = filterProducts;