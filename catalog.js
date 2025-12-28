// Catalog JavaScript Logic - Simple Navigation: Category → Products (All Categories)

let currentCategory = null;

const elements = {
    categoriesView: document.getElementById('categoriesView'),
    productsView: document.getElementById('productsView'),
    productCategoryTitle: document.getElementById('productCategoryTitle'),
    productsList: document.getElementById('productsList'),
    backToCategories: document.getElementById('backToCategories')
};

// Initialize Category Click Handlers
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const category = card.dataset.category;
        selectCategory(category);
    });
});

// Back to Categories
elements.backToCategories.addEventListener('click', () => {
    showView('categories');
    currentCategory = null;
});

// Show/Hide Views
function showView(viewType) {
    elements.categoriesView.classList.add('hidden');
    elements.productsView.classList.add('hidden');

    if (viewType === 'categories') {
        elements.categoriesView.classList.remove('hidden');
    } else if (viewType === 'products') {
        elements.productsView.classList.remove('hidden');
    }
}

// Select Category and Show Products Directly
function selectCategory(categoryKey) {
    currentCategory = categoryKey;
    const categoryData = catalogData[categoryKey];

    if (!categoryData) {
        console.error('Category not found:', categoryKey);
        return;
    }

    // Display category name
    elements.productCategoryTitle.textContent = categoryData.name;

    // Get products array
    let products = categoryData.products || [];

    // Display products
    displayProducts(products);
    showView('products');
}

// Display Products on Screen
function displayProducts(products) {
    elements.productsList.innerHTML = '';

    if (products.length === 0) {
        elements.productsList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px;">Товари наразі відсутні.</p>';
        return;
    }

    products.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const availabilityClass = product.availability === 'in_stock' ? 'availability-in-stock' : 'availability-order';
        const availabilityText = product.availability === 'in_stock' ? '✅ В наявності' : '⏳ Під замовлення';

        card.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-code">Артикул: <strong>${product.code}</strong></p>
                <div class="product-availability ${availabilityClass}">${availabilityText}</div>
                <div class="product-price">${product.price}</div>
                <div class="product-actions">
                    <button class="btn btn-order" onclick="orderProduct('${product.code}', '${product.name}')">🛒 Замовити</button>
                    <a href="https://t.me/+380967455916" target="_blank" rel="noopener noreferrer" class="btn btn-contact">💬 Telegram</a>
                </div>
            </div>
        `;

        elements.productsList.appendChild(card);
    });
}

// Order Product Handler
function orderProduct(code, name) {
    alert(`Замовлення товару: ${name}\nАртикул: ${code}\n\nДякуємо за замовлення! Наші консультанти зв'яжуться з вами найближчим часом.`);
}

// Check URL parameters for category preselection
window.addEventListener('load', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category && catalogData[category]) {
        selectCategory(category);
    }
});
