document.addEventListener('DOMContentLoaded', () => {
    const LOGGED_IN_USER_KEY = 'loggedInUser';
    const PRODUCTS_KEY = 'products';

    const loggedInUser = JSON.parse(localStorage.getItem(LOGGED_IN_USER_KEY));
    if (!loggedInUser || loggedInUser.role !== 'user') {
        window.location.href = 'login.html';
        return;
    }

    const logoutBtn = document.getElementById('logoutBtn');
    const productList = document.getElementById('product-list');

    function displayProducts() {
        const products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];
        
        if (!productList) return;

        if (products.length === 0) {
            productList.innerHTML = '<p class="no-products-message">Hiện tại chưa có sản phẩm nào.</p>';
            return;
        }

        productList.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-card-content">
                    <h3>${product.name}</h3>
                    <p class="price">${product.price.toLocaleString('vi-VN')} VNĐ</p>
                    <p>${product.description}</p>
                </div>
            </div>
        `).join('');
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem(LOGGED_IN_USER_KEY);
            window.location.href = 'login.html';
        });
    }

    displayProducts();
});

