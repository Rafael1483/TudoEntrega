// ===== FUNCIONALIDADES GERAIS =====

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animação de entrada dos elementos ao fazer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Aplicar animação aos cards
document.querySelectorAll('.category-card, .feature-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Função para adicionar ao carrinho (para a página de catálogo)
function addToCart(productId, productName, productPrice) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const product = {
        id: productId,
        name: productName,
        price: productPrice,
        timestamp: new Date().getTime()
    };
    
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Mostrar notificação
    showNotification(`${productName} adicionado ao carrinho!`);
    updateCartCount();
}

// Função para remover do carrinho
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    loadCart();
}

// Atualizar contagem do carrinho
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Carregar carrinho
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartContainer = document.querySelector('.cart-items');
    
    if (!cartContainer) return;
    
    cartContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <p class="cart-item-name">${item.name}</p>
                <p class="cart-item-price">R$ ${item.price.toLocaleString('pt-BR')}</p>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${index})">✕</button>
        `;
        cartContainer.appendChild(cartItem);
    });
    
    const totalElement = document.querySelector('.cart-total');
    if (totalElement) {
        totalElement.textContent = `R$ ${total.toLocaleString('pt-BR')}`;
    }
}

// Mostrar notificação
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Calcular tempo de entrega baseado no estado
function calculateDeliveryTime(state) {
    const deliveryTimes = {
        'AC': 7, 'AL': 5, 'AP': 8, 'AM': 8, 'BA': 4, 'CE': 5, 'DF': 1, 'ES': 3,
        'GO': 2, 'MA': 6, 'MT': 3, 'MS': 2, 'MG': 2, 'PA': 7, 'PB': 5, 'PR': 2,
        'PE': 5, 'PI': 5, 'RJ': 2, 'RN': 5, 'RS': 3, 'RO': 7, 'RR': 9, 'SC': 3,
        'SP': 2, 'SE': 4, 'TO': 3
    };
    
    return deliveryTimes[state] || 5;
}

// Atualizar tempo de entrega quando estado é selecionado
function updateDeliveryTime() {
    const stateSelect = document.querySelector('select[name="state"]');
    const deliveryTimeElement = document.querySelector('.delivery-time');
    
    if (stateSelect && deliveryTimeElement) {
        stateSelect.addEventListener('change', function() {
            const days = calculateDeliveryTime(this.value);
            deliveryTimeElement.textContent = `Entrega em ${days} dia${days > 1 ? 's' : ''}`;
        });
    }
}

// Calcular salário do entregador
function calculateSalary() {
    const experience = document.querySelector('select[name="experience"]')?.value;
    const vehicle = document.querySelector('select[name="vehicle"]')?.value;
    const deliveries = document.querySelector('select[name="deliveriesPerMonth"]')?.value;
    
    if (!experience || !vehicle || !deliveries) return;
    
    const salaryBase = {
        'moto': 2500,
        'carro': 3000,
        'bicicleta': 1800,
        'eletrica': 2200
    };
    
    const experienceMultiplier = {
        '0-6': 1.0,
        '6-12': 1.15,
        '1-2': 1.25,
        '2-5': 1.40,
        '5+': 1.60
    };
    
    const deliveryBonus = {
        '0-50': 0,
        '50-100': 200,
        '100-200': 500,
        '200+': 1000
    };
    
    const base = salaryBase[vehicle] || 2500;
    const multiplier = experienceMultiplier[experience] || 1.0;
    const bonus = deliveryBonus[deliveries] || 0;
    
    const estimated = Math.round(base * multiplier + bonus);
    
    const salaryElement = document.querySelector('.salary-estimate');
    if (salaryElement) {
        salaryElement.textContent = `R$ ${estimated.toLocaleString('pt-BR')}`;
    }
}

// Validar formulário
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
        } else {
            input.classList.remove('error');
        }
    });
    
    return isValid;
}

// Enviar formulário
function submitForm(formId, redirectUrl) {
    if (!validateForm(formId)) {
        showNotification('Por favor, preencha todos os campos obrigatórios!');
        return false;
    }
    
    const form = document.getElementById(formId);
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    console.log('Dados do formulário:', data);
    
    // Simular envio (em produção, seria feito via API)
    showNotification('Cadastro realizado com sucesso!');
    
    setTimeout(() => {
        if (redirectUrl) {
            window.location.href = redirectUrl;
        } else {
            form.reset();
        }
    }, 2000);
    
    return false;
}

// Inicializar quando o documento estiver pronto
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    updateDeliveryTime();
    
    // Adicionar listeners aos selects de salário
    const salarySelects = document.querySelectorAll('select[name="experience"], select[name="vehicle"], select[name="deliveriesPerMonth"]');
    salarySelects.forEach(select => {
        select.addEventListener('change', calculateSalary);
    });
});

// Função para abrir/fechar carrinho
function toggleCart() {
    const cartSidebar = document.querySelector('.cart-sidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('open');
    }
}

// Fechar carrinho ao clicar fora
document.addEventListener('click', function(event) {
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartButton = document.querySelector('.cart-button');
    
    if (cartSidebar && !cartSidebar.contains(event.target) && !cartButton?.contains(event.target)) {
        cartSidebar?.classList.remove('open');
    }
});
