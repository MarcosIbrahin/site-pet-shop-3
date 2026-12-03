
const WHATSAPP = "5511999999999";

// CATÁLOGO DE PRODUTOS
const products = [
  {
    id: 1,
    name: "Ração Premium para Cães",
    category: "Cachorros",
    price: 89.90,
    img: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=700",
    description: "Alimento completo para cães adultos."
  },
  {
    id: 2,
    name: "Coleira Ajustável",
    category: "Cachorros",
    price: 34.90,
    img: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=700",
    description: "Coleira confortável e resistente."
  },
  {
    id: 3,
    name: "Brinquedo Mordedor",
    category: "Cachorros",
    price: 24.90,
    img: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=700",
    description: "Brinquedo para diversão e entretenimento."
  },
  {
    id: 4,
    name: "Cama Pet",
    category: "Cachorros",
    price: 119.90,
    img: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=700",
    description: "Caminha macia e confortável."
  },
  {
    id: 5,
    name: "Ração para Gatos",
    category: "Gatos",
    price: 76.50,
    img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=700",
    description: "Nutrição balanceada para gatos."
  },
  {
    id: 6,
    name: "Arranhador para Gatos",
    category: "Gatos",
    price: 139.90,
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=700",
    description: "Espaço para brincar e afiar as unhas."
  },
  {
    id: 7,
    name: "Varinha com Penas",
    category: "Gatos",
    price: 19.90,
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=700",
    description: "Brinquedo interativo para gatos."
  },
  {
    id: 8,
    name: "Areia Higiênica",
    category: "Gatos",
    price: 29.90,
    img: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=700",
    description: "Areia para manter a caixa limpa."
  },
  {
    id: 9,
    name: "Aquário Decorativo",
    category: "Outros pets",
    price: 159.90,
    img: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=700",
    description: "Aquário para peixes ornamentais."
  },
  {
    id: 10,
    name: "Alimento para Peixes",
    category: "Outros pets",
    price: 18.90,
    img: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?w=700",
    description: "Alimento em flocos para peixes."
  },
  {
    id: 11,
    name: "Bebedouro para Roedores",
    category: "Outros pets",
    price: 22.90,
    img: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=700",
    description: "Bebedouro prático para pequenos animais."
  },
  {
    id: 12,
    name: "Casinha para Coelho",
    category: "Outros pets",
    price: 84.90,
    img: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=700",
    description: "Abrigo confortável para coelhos."
  }
];

// CARRINHO
let cart = JSON.parse(localStorage.getItem("petlifeCart") || "[]");

// FORMATAÇÃO DOS PREÇOS
function money(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// CRIAÇÃO DOS CARDS
function productCard(product) {
  return `
    <article class="product">
      <img src="${product.img}" alt="${product.name}">
      <div class="product-info">
        <small>${product.category}</small>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="price">${money(product.price)}</div>
        <button class="btn" onclick="addToCart(${product.id})">
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  `;
}

// MOSTRAR PRODUTOS
function renderProducts() {
  document.getElementById("productList").innerHTML =
    products.map(productCard).join("");

  document.getElementById("dogList").innerHTML =
    products.filter(p => p.category === "Cachorros").map(productCard).join("");

  document.getElementById("catList").innerHTML =
    products.filter(p => p.category === "Gatos").map(productCard).join("");

  document.getElementById("otherList").innerHTML =
    products.filter(p => p.category === "Outros pets").map(productCard).join("");
}

// FILTRAR CATEGORIAS
function showCategory(category, button) {
  document.getElementById("produtos").scrollIntoView();

  const filtered = category === "Todos"
    ? products
    : products.filter(p => p.category === category);

  document.getElementById("productList").innerHTML =
    filtered.map(productCard).join("");

  document.querySelectorAll(".filter-buttons button")
    .forEach(b => b.classList.remove("active"));

  if (button) {
    button.classList.add("active");
  }
}

// ADICIONAR AO CARRINHO
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  saveCart();
  alert(product.name + " adicionado ao carrinho!");
}

// SALVAR CARRINHO
function saveCart() {
  localStorage.setItem("petlifeCart", JSON.stringify(cart));
  updateCart();
}

// ATUALIZAR CARRINHO
function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  document.getElementById("cartCount").textContent = count;

  const container = document.getElementById("cartItems");

  if (cart.length === 0) {
    container.innerHTML =
      '<p class="empty">Seu carrinho está vazio.</p>';
  } else {
    container.innerHTML = cart.map(item => {
      const p = products.find(product => product.id === item.id);

      return `
        <div class="cart-item">
          <img src="${p.img}" alt="${p.name}">
          <div>
            <b>${p.name}</b>
            <p>${money(p.price)} × ${item.qty}</p>
            <button onclick="removeItem(${p.id})">Remover</button>
          </div>
          <b>${money(p.price * item.qty)}</b>
        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, item) => {
    const p = products.find(product => product.id === item.id);
    return sum + p.price * item.qty;
  }, 0);

  document.getElementById("cartTotal").textContent = money(total);
}

// REMOVER PRODUTO
function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

// ENVIAR MENSAGEM PELO WHATSAPP
function sendWhatsApp(message) {
  if (WHATSAPP === "5511999999999") {
    alert("Configure o número do WhatsApp no arquivo script.js antes de usar.");
    return;
  }

  window.open(
    "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(message),
    "_blank"
  );
}

// BUSCA
document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const term = document.getElementById("searchInput").value
    .trim().toLowerCase();

  const filtered = products.filter(p =>
    (p.name + " " + p.category).toLowerCase().includes(term)
  );

  document.getElementById("productList").innerHTML =
    filtered.length
      ? filtered.map(productCard).join("")
      : '<p class="empty">Nenhum produto encontrado.</p>';

  document.getElementById("produtos").scrollIntoView();
});

// FINALIZAR PEDIDO
document.getElementById("checkoutForm").addEventListener("submit", function(e) {
  e.preventDefault();

  if (cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  const name = document.getElementById("customerName").value;
  const phone = document.getElementById("customerPhone").value;
  const address = document.getElementById("customerAddress").value;

  const lines = cart.map(item => {
    const p = products.find(product => product.id === item.id);
    return `${p.name} x${item.qty} - ${money(p.price * item.qty)}`;
  });

  const total = cart.reduce((sum, item) => {
    const p = products.find(product => product.id === item.id);
    return sum + p.price * item.qty;
  }, 0);

  const message =
    `Olá! Quero fazer um pedido na PETLIFE.\n\n` +
    `Nome: ${name}\nTelefone: ${phone}\nEndereço: ${address}\n\n` +
    `Produtos:\n${lines.join("\n")}\n\nTotal: ${money(total)}`;

  sendWhatsApp(message);
});

// AGENDAMENTO
document.getElementById("serviceForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = new FormData(this);

  const message =
    `Olá! Quero agendar um serviço na PETLIFE.\n` +
    `Nome: ${data.get("name")}\n` +
    `Pet: ${data.get("pet")}\n` +
    `Serviço: ${data.get("choice")}\n` +
    `Data: ${data.get("date")}`;

  sendWhatsApp(message);
});

// CONTATO
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const data = new FormData(this);

  const message =
    `Olá! Meu nome é ${data.get("name")}.\n` +
    `${data.get("message")}`;

  sendWhatsApp(message);
});

// INICIAR SITE
renderProducts();
updateCart();
