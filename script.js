document.addEventListener('DOMContentLoaded', () => {
    // CARRUSEL DE 6 FOTOS
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 3000);
});

// FUNCIONES GENERALES
let cart = [];
function openLogin() { document.getElementById('login-modal').style.display = 'block'; }
function closeLogin() { document.getElementById('login-modal').style.display = 'none'; }
function toggleCart() { document.getElementById('cart-panel').classList.toggle('active'); }
function acceptCookies() { document.getElementById('cookie-banner').style.display = 'none'; }

function changeColor(imgId, newSrc) {
    document.getElementById(imgId).src = newSrc;
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    alert(name + " afegit!");
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const totalElement = document.getElementById('cart-total-price');
    const countElement = document.getElementById('cart-count');
    container.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        container.innerHTML += `<p style="margin-bottom:10px">${item.name} - ${item.price}€</p>`;
        total += item.price;
    });
    countElement.innerText = cart.length;
    totalElement.innerText = total.toFixed(2);
}

// --- CÓDIGO AÑADIDO PARA EL LOGIN/REGISTRO ---

function showForm(formType) {
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const recoverBox = document.getElementById('recover-box');

    // Ocultamos todos los contenedores primero
    loginBox.style.display = 'none';
    registerBox.style.display = 'none';
    recoverBox.style.display = 'none';

    // Mostramos solo el que se ha solicitado
    if (formType === 'login') {
        loginBox.style.display = 'block';
    } else if (formType === 'register') {
        registerBox.style.display = 'block';
    } else if (formType === 'recover') {
        recoverBox.style.display = 'block';
    }
}