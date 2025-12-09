// ===== DADOS DOS PRODUTOS =====
const products = {
    tech: [
        { id: 1, name: "iPhone 15 Pro", price: 7999, icon: "📱" },
        { id: 2, name: "Samsung Galaxy S24", price: 5999, icon: "📱" },
        { id: 3, name: "MacBook Air M3", price: 12999, icon: "💻" },
        { id: 4, name: "iPad Pro 12.9", price: 8999, icon: "📱" },
        { id: 5, name: "AirPods Pro", price: 2499, icon: "🎧" },
        { id: 6, name: "Apple Watch Ultra", price: 5999, icon: "⌚" },
        { id: 7, name: "Sony WH-1000XM5", price: 2799, icon: "🎧" },
        { id: 8, name: "DJI Mini 4 Pro", price: 4999, icon: "🚁" },
        { id: 9, name: "GoPro Hero 12", price: 3999, icon: "📷" },
        { id: 10, name: "Kindle Paperwhite", price: 699, icon: "📖" }
    ],
    food: [
        { id: 11, name: "Pizza Gourmet", price: 89, icon: "🍕" },
        { id: 12, name: "Sushi Premium", price: 120, icon: "🍣" },
        { id: 13, name: "Hambúrguer Artesanal", price: 65, icon: "🍔" },
        { id: 14, name: "Bolo de Chocolate", price: 45, icon: "🍰" },
        { id: 15, name: "Café Especial", price: 35, icon: "☕" },
        { id: 16, name: "Açaí Premium", price: 28, icon: "🍇" },
        { id: 17, name: "Marmita Fit", price: 55, icon: "🍱" },
        { id: 18, name: "Doces Artesanais", price: 40, icon: "🍪" },
        { id: 19, name: "Pastel Crocante", price: 15, icon: "🥟" },
        { id: 20, name: "Refrigerante Premium", price: 12, icon: "🥤" }
    ],
    fashion: [
        { id: 21, name: "Camiseta Premium", price: 129, icon: "👕" },
        { id: 22, name: "Calça Jeans", price: 189, icon: "👖" },
        { id: 23, name: "Jaqueta de Couro", price: 599, icon: "🧥" },
        { id: 24, name: "Sapato Social", price: 299, icon: "👞" },
        { id: 25, name: "Tênis Esportivo", price: 349, icon: "👟" },
        { id: 26, name: "Bolsa de Mão", price: 249, icon: "👜" },
        { id: 27, name: "Óculos de Sol", price: 199, icon: "😎" },
        { id: 28, name: "Relógio Analógico", price: 399, icon: "⌚" },
        { id: 29, name: "Cinturão de Couro", price: 89, icon: "🎀" },
        { id: 30, name: "Lenço de Seda", price: 79, icon: "🧣" }
    ],
    books: [
        { id: 31, name: "O Poder do Hábito", price: 59, icon: "📚" },
        { id: 32, name: "Sapiens", price: 65, icon: "📚" },
        { id: 33, name: "1984", price: 45, icon: "📚" },
        { id: 34, name: "O Senhor dos Anéis", price: 89, icon: "📚" },
        { id: 35, name: "Mindset", price: 55, icon: "📚" },
        { id: 36, name: "Rápido e Devagar", price: 62, icon: "📚" },
        { id: 37, name: "Hábitos Atômicos", price: 58, icon: "📚" },
        { id: 38, name: "O Homem em Busca de Significado", price: 52, icon: "📚" },
        { id: 39, name: "Inteligência Emocional", price: 48, icon: "📚" },
        { id: 40, name: "Pensando Rápido e Devagar", price: 62, icon: "📚" }
    ],
    home: [
        { id: 41, name: "Luminária LED", price: 149, icon: "💡" },
        { id: 42, name: "Almofada Decorativa", price: 89, icon: "🛋️" },
        { id: 43, name: "Tapete Persa", price: 399, icon: "🧵" },
        { id: 44, name: "Quadro Moderno", price: 199, icon: "🖼️" },
        { id: 45, name: "Planta Artificial", price: 79, icon: "🌿" },
        { id: 46, name: "Vaso Decorativo", price: 129, icon: "🏺" },
        { id: 47, name: "Espelho Decorativo", price: 189, icon: "🪞" },
        { id: 48, name: "Cortina Blackout", price: 249, icon: "🪟" },
        { id: 49, name: "Difusor de Aromas", price: 99, icon: "🌸" },
        { id: 50, name: "Relógio de Parede", price: 159, icon: "🕐" }
    ]
};

let currentCategory = 'tech';

// Renderizar produtos
function renderProducts(category = 'tech') {
    const grid = document.getElementById('productsGrid');
    const categoryProducts = products[category] || [];
    
    grid.innerHTML = '';
    
    categoryProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <p class="product-name">${product.name}</p>
                <p class="product-price">R$ ${product.price.toLocaleString('pt-BR')}</p>
                <button class="product-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    Adicionar
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filtrar por categoria
function filterByCategory(category) {
    currentCategory = category;
    
    // Atualizar botões ativos
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Renderizar produtos
    renderProducts(category);
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    renderProducts('tech');
    loadCart();
});
