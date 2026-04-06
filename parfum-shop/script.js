// ==================== МАССИВ ТОВАРОВ ДЛЯ КАТАЛОГА ====================
const products = [
    { name: "Montale", price: 5990, type: "унисекс", image: "images/Montalee.webp", link: "montale.html" },
    { name: "Tom Ford Tobacco Vanille", price: 8990, type: "унисекс", image: "images/tom%20ford%20tabaco.webp", link: "tomford.html" },
    { name: "Versace", price: 4990, type: "женский", image: "images/versace.webp", link: "versace.html" }
];

// ==================== КОРЗИНА ====================
let cart = [];
// Загрузка корзины из LocalStorage при старте
function loadCartFromStorage() {
    const savedCart = localStorage.getItem("perfume_cart");
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartDisplay(); // обновляем отображение корзины
    }
}
// Сохранение корзины в LocalStorage
function saveCartToStorage() {
    localStorage.setItem("perfume_cart", JSON.stringify(cart));
}


// Функция для отображения товаров в каталоге (с фильтром)
const displayProducts = (filterType = 'all') => {
    const catalogContainer = document.getElementById('catalog-container');
    if (!catalogContainer) return;
    
    catalogContainer.innerHTML = '';
    
    const filteredProducts = filterType === 'all' 
        ? products 
        : products.filter(product => product.type === filterType);
    
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p><strong>Тип:</strong> ${product.type}</p>
            <p><strong>Цена:</strong> ${product.price} ₽</p>
            <a href="${product.link}">Подробнее</a>
            <button class="add-to-cart-btn" data-name="${product.name}" data-price="${product.price}" data-type="${product.type}">➕ Добавить в корзину</button>
        `;
        catalogContainer.appendChild(card);
    });
    
    // Добавляем обработчики для кнопок в каталоге
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const button = e.target;
            addToCart({
                name: button.dataset.name,
                price: Number(button.dataset.price),
                type: button.dataset.type
            });
        });
    });
};

// Функция добавления в корзину
const addToCart = (product) => {
    cart.push(product);
    saveCartToStorage();  
    updateCartDisplay();
};

// Функция удаления из корзины
const removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCartToStorage()
    updateCartDisplay();
};

// Функция подсчета общей суммы (стрелочная функция)
const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
};

// Функция обновления отображения корзины
const updateCartDisplay = () => {
    const cartItemsDiv = document.getElementById('cart-items');
    const cartTotalP = document.getElementById('cart-total');
    
    if (!cartItemsDiv || !cartTotalP) return;
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="color: rgb(255,200,220);">Корзина пуста</p>';
        cartTotalP.textContent = 'Итого: 0 ₽';
        return;
    }
    
    cartItemsDiv.innerHTML = '';
    
    cart.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 10px;
            margin: 5px 0;
            background-color: rgba(255,105,180,0.1);
            border-radius: 5px;
            color: rgb(255,200,220);
        `;
        itemDiv.innerHTML = `
            <span>${item.name} - ${item.price} ₽</span>
            <button class="remove-btn" data-index="${index}" style="
                background-color: rgb(255,105,180);
                color: black;
                border: none;
                padding: 5px 10px;
                border-radius: 5px;
                cursor: pointer;
            ">✖</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });
    
    // Обработчики для кнопок удаления
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            removeFromCart(Number(e.target.dataset.index));
        });
    });
    
    const total = calculateTotal();
    cartTotalP.textContent = `Итого: ${total} ₽`;
};

// ==================== ОБРАБОТЧИКИ СОБЫТИЙ ====================

// Фильтр в каталоге
const filterSelect = document.getElementById('filter');
if (filterSelect) {
    filterSelect.addEventListener('change', (e) => {
        displayProducts(e.target.value);
    });
}

// Кнопка очистки корзины
const clearCartBtn = document.getElementById('clear-cart-btn');
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('❌ Корзина и так пуста!');
    } else {
        cart = [];
        saveCartToStorage();  // <-- ДОБАВИТЬ ЭТУ СТРОКУ
        updateCartDisplay();
        alert('🧹 Корзина очищена!');
    }
});
}

// Кнопка оплаты
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('❌ Корзина пуста! Добавьте товары перед оплатой.');
        } else {
            const total = calculateTotal();
            alert(`✅ Оплата прошла успешно! Сумма: ${total} ₽. Спасибо за покупку!`);
            cart = [];
            saveCartToStorage(); 
            updateCartDisplay();
        }
    });
}

// Обработчики для кнопок на страницах товаров
const addCartButtonListeners = () => {
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const button = e.target;
            addToCart({
                name: button.dataset.name,
                price: Number(button.dataset.price),
                type: button.dataset.type
            });
        });
    });
};

// Загрузка страницы
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    addCartButtonListeners();
    loadCartFromStorage();
});