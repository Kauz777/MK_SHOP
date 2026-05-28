
/* =========================
   LOGIN SIMPLES
========================= */

function login(){
    const email = document.getElementById("email").value;

    if(email){
        localStorage.setItem("user", email);
        alert("Login realizado!");
        window.location.href = "index.html";
    }
}

function isLogged(){
    return localStorage.getItem("user") !== null;
}

/* =========================
   CARRINHO
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, image){

    if(!isLogged()){
        alert("Faça login para continuar");
        window.location.href = "login.html";
        return;
    }

    cart.push({
        name,
        price,
        image
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Produto adicionado ao carrinho!");
}

/* remover item */
function removeItem(index){

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();
}

/* render carrinho */
function renderCart(){

    const box = document.getElementById("cart-items");
    const totalBox = document.getElementById("total");

    if(!box) return;

    box.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        box.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}">
            <div>
                <h3>${item.name}</h3>
                <p>R$ ${item.price.toFixed(2)}</p>

                <button onclick="removeItem(${index})">Remover</button>
            </div>
        </div>
        `;
    });

    if(totalBox){
        totalBox.innerText = "Total: R$ " + total.toFixed(2);
    }
}

/* =========================
   FINALIZAR COMPRA (WHATSAPP FIX)
========================= */

function finalizarCompra(){

    if(cart.length === 0){
        alert("Carrinho vazio!");
        return;
    }

    let pedidoId = "MK-" + Date.now();

    let linhas = [];

    linhas.push("🛒 PEDIDO MK PRATA");
    linhas.push("📦 Pedido: " + pedidoId);
    linhas.push("");
    linhas.push("Itens:");

    let total = 0;

    cart.forEach(item => {

        total += item.price;

        linhas.push("🔹 " + item.name);
        linhas.push("💰 R$ " + item.price.toFixed(2));
        linhas.push("");
    });

    linhas.push("💵 TOTAL: R$ " + total.toFixed(2));
    linhas.push("");
    linhas.push("💎 Obrigado pela preferência");

    let msg = linhas.join("\n");

    let numero = "5511912201650";

    let url = "https://wa.me/" + numero + "?text=" + encodeURIComponent(msg);

    // salvar pedido no histórico
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push({
        id: pedidoId,
        items: cart,
        total: total,
        status: "Em análise"
    });

    localStorage.setItem("orders", JSON.stringify(orders));

    // limpar carrinho
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));

    renderCart();

    window.open(url, "_blank");
}

/* =========================
   PEDIDOS
========================= */

function renderOrders(){

    const box = document.getElementById("orders");

    if(!box) return;

    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    box.innerHTML = "";

    orders.forEach(order => {

        box.innerHTML += `
        <div class="order-card">

            <h3>Pedido: ${order.id}</h3>
            <p>Status: ${order.status}</p>
            <p>Total: R$ ${order.total.toFixed(2)}</p>

            <button onclick="support('${order.id}')">
                Falar com atendente
            </button>

        </div>
        `;
    });
}

/* suporte WhatsApp */
function support(orderId){

    let msg = "Olá, quero informações do pedido " + orderId;

    let url = "https://wa.me/5511912201650?text=" + encodeURIComponent(msg);

    window.open(url, "_blank");
}

/* INIT */
document.addEventListener("DOMContentLoaded", () => {
    renderCart();
    renderOrders();
});