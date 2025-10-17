const LOGGED_IN_USER_KEY = 'loggedInUser';

function redirectToPage(user) {
    if (user && user.role === 'admin') {
        window.location.href = 'admin.html';
    } else {
        window.location.href = 'home.html';
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = JSON.parse(localStorage.getItem(LOGGED_IN_USER_KEY));
    if (loggedInUser) {
        redirectToPage(loggedInUser);
    }
});

const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessageElement = document.getElementById('error-message'); 

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const mockUsers = [
        { email: 'admin@example.com', password: '123456', role: 'admin' },
        { email: 'user@example.com', password: '123456', role: 'user' }
    ];

    const foundUser = mockUsers.find(user => user.email === email && user.password === password);

    if (foundUser) {
        const userToStore = {
            email: foundUser.email,
            role: foundUser.role
        };
        localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(userToStore));
        
        redirectToPage(foundUser);
    } else {
        if (errorMessageElement) {
            errorMessageElement.textContent = 'Email hoặc mật khẩu không chính xác.';
        } else {
            console.error("Không tìm thấy phần tử hiển thị lỗi. Hãy kiểm tra id trong HTML.");
        }
    }
});
