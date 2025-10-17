document.addEventListener('DOMContentLoaded', () => {
    const LOGGED_IN_USER_KEY = 'loggedInUser';
    const USERS_KEY = 'users';
    const PRODUCTS_KEY = 'products';

    const loggedInUser = JSON.parse(localStorage.getItem(LOGGED_IN_USER_KEY));
    if (!loggedInUser || loggedInUser.role !== 'admin') {
        window.location.href = 'login.html';
        return;
    }

    const logoutBtn = document.getElementById('logoutBtn');
    const userForm = document.getElementById('userForm');
    const userTableBody = document.querySelector('#userTable tbody');
    const userIdInput = document.getElementById('userId');
    const userNameInput = document.getElementById('userName');
    const userEmailInput = document.getElementById('userEmail');
    const userRoleInput = document.getElementById('userRole');

    const productForm = document.getElementById('productForm');
    const productTableBody = document.querySelector('#productTable tbody');
    const productIdInput = document.getElementById('productId');
    const productNameInput = document.getElementById('productName');
    const productPriceInput = document.getElementById('productPrice');
    const productDescInput = document.getElementById('productDesc');
    const productImageInput = document.getElementById('productImage');

    let users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    let products = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];

    function initializeData() {
        if (users.length === 0) {
            users = [
                { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'admin' },
                { id: 2, name: 'Normal User', email: 'user@example.com', role: 'user' }
            ];
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }
        if (products.length === 0) {
            products = [
                { id: 1, name: "iPhone 17 Pro", price: 32000000, description: "Điện thoại cao cấp từ Apple" },
                { id: 2, name: "iPhone 17 Pro Max", price: 55000000, description: "Điện thoại cao cấp từ Apple"},
                { id: 3, name: "iPhone 17", price: 29600000, description: "Điện thoại cao cấp từ Apple"},
                { id: 4, name: "iPhone 16 Pro Max", price: 48890000, description: "Điện thoại cao cấp từ Apple"}
            ];
            localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
        }
    }

    function renderUsers() {
        if (!userTableBody) return;
        userTableBody.innerHTML = '';
        users.forEach(user => {
            const row = userTableBody.insertRow();
            row.innerHTML = `
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.role}</td>
                <td>
                    <button class="btn btn-edit" data-id="${user.id}">Sửa</button>
                    <button class="btn btn-delete" data-id="${user.id}">Xóa</button>
                </td>
            `;
        });
    }

    function renderProducts() {
        if (!productTableBody) return;
        productTableBody.innerHTML = '';
        products.forEach(product => {
            const row = productTableBody.insertRow();
            row.innerHTML = `
                <td>${product.name}</td>
                <td>${product.price.toLocaleString('vi-VN')}</td>
                <td>${product.description}</td>
                <td><img src="${product.image}" alt="${product.name}" width="50" onerror="this.onerror=null;this.src='https://placehold.co/100x100/cccccc/ffffff?text=N/A';"></td>
                <td>
                    <button class="btn btn-edit" data-id="${product.id}">Sửa</button>
                    <button class="btn btn-delete" data-id="${product.id}">Xóa</button>
                </td>
            `;
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem(LOGGED_IN_USER_KEY);
            window.location.href = 'login.html';
        });
    }

    if (userForm) {
        userForm.addEventListener('submit', e => {
            e.preventDefault();
            const id = userIdInput.value;
            const user = {
                id: id ? parseInt(id) : Date.now(),
                name: userNameInput.value,
                email: userEmailInput.value,
                role: userRoleInput.value
            };
            if (id) {
                users = users.map(u => u.id === user.id ? user : u);
            } else {
                users.push(user);
            }
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
            renderUsers();
            userForm.reset();
            userIdInput.value = '';
        });
    }

    if (productForm) {
        productForm.addEventListener('submit', e => {
            e.preventDefault();
            const id = productIdInput.value;
            const product = {
                id: id ? parseInt(id) : Date.now(),
                name: productNameInput.value,
                price: parseFloat(productPriceInput.value),
                description: productDescInput.value,
                image: productImageInput.value
            };
            if (id) {
                products = products.map(p => p.id === product.id ? product : p);
            } else {
                products.push(product);
            }
            localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
            renderProducts();
            productForm.reset();
            productIdInput.value = '';
        });
    }

    if (userTableBody) {
        userTableBody.addEventListener('click', e => {
            const target = e.target;
            if (target.tagName !== 'BUTTON') return;

            const id = parseInt(target.dataset.id);

            if (target.classList.contains('btn-edit')) {
                const user = users.find(u => u.id === id);
                if (user) {
                    userIdInput.value = user.id;
                    userNameInput.value = user.name;
                    userEmailInput.value = user.email;
                    userRoleInput.value = user.role;
                }
            } else if (target.classList.contains('btn-delete')) {
                if (confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
                    users = users.filter(u => u.id !== id);
                    localStorage.setItem(USERS_KEY, JSON.stringify(users));
                    renderUsers();
                }
            }
        });
    }

    if (productTableBody) {
        productTableBody.addEventListener('click', e => {
            const target = e.target;
            if (target.tagName !== 'BUTTON') return;
            
            const id = parseInt(target.dataset.id);

            if (target.classList.contains('btn-edit')) {
                const product = products.find(p => p.id === id);
                if (product) {
                    productIdInput.value = product.id;
                    productNameInput.value = product.name;
                    productPriceInput.value = product.price;
                    productDescInput.value = product.description;
                    productImageInput.value = product.image;
                }
            } else if (target.classList.contains('btn-delete')) {
                if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
                    products = products.filter(p => p.id !== id);
                    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
                    renderProducts();
                }
            }
        });
    }

    initializeData();
    renderUsers();
    renderProducts();
});

