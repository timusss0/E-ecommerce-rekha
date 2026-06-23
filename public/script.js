const products = [
    {
        id: 1,
        name: "Laptop ASUS",
        price: 8500000,
        stock: 5,
        image: "https://picsum.photos/300?random=1"
    },
    {
        id: 2,
        name: "Mouse Logitech",
        price: 250000,
        stock: 10,
        image: "https://picsum.photos/300?random=2"
    },
    {
        id: 3,
        name: "Mechanical Keyboard",
        price: 650000,
        stock: 7,
        image: "https://picsum.photos/300?random=3"
    },
    {
        id: 4,
        name: "Gaming Headset",
        price: 450000,
        stock: 8,
        image: "https://picsum.photos/300?random=4"
    }
];

let cart = [];
let orders = [];

// Pastikan dataLayer tersedia
window.dataLayer = window.dataLayer || [];

function renderProducts(data) {

    const container = document.getElementById("product-list");

    container.innerHTML = "";

    data.forEach(product => {

        container.innerHTML += `
        <div class="card">

            <img src="${product.image}" alt="${product.name}">

            <div class="card-body">

                <h3>${product.name}</h3>

                <p>
                    Rp ${product.price.toLocaleString('id-ID')}
                </p>

                <p>
                    Stock:
                    <strong>${product.stock}</strong>
                </p>

                ${
                    product.stock > 0
                    ?
                    `<button onclick="addToCart(${product.id})">
                        Add To Cart
                    </button>`
                    :
                    `<button disabled>
                        Out Of Stock
                    </button>`
                }

            </div>

        </div>
        `;
    });
}

function addToCart(id){

    const product =
    products.find(p => p.id === id);

    if(!product){
        return;
    }

    if(product.stock <= 0){

        alert("Stok habis");

        return;
    }

    product.stock--;

    cart.push({
        id: product.id,
        name: product.name,
        price: product.price
    });

    console.log("Before Push", dataLayer);

    dataLayer.push({
        event: "add_to_cart",
        product_name: product.name,
        product_price: product.price
    });

    console.log("After Push", dataLayer);

    console.log("add_to_cart", {
        product_name: product.name,
        product_price: product.price
    });

    renderProducts(products);
    renderCart();
}

function removeCart(index){

    const item = cart[index];

    const product =
    products.find(
        p => p.id === item.id
    );

    if(product){
        product.stock++;
    }

    console.log("Before Remove Push", dataLayer);

    dataLayer.push({
        event: "remove_from_cart",
        product_name: item.name,
        product_price: item.price
    });

    console.log("After Remove Push", dataLayer);

    console.log("remove_from_cart", {
        product_name: item.name,
        product_price: item.price
    });

    cart.splice(index,1);

    renderProducts(products);
    renderCart();
}

function renderCart(){

    const cartList =
    document.getElementById("cart-list");

    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item,index)=>{

        total += item.price;

        cartList.innerHTML += `
        <li>

            ${item.name}
            -
            Rp ${item.price.toLocaleString('id-ID')}

            <button
                class="remove-btn"
                onclick="removeCart(${index})">
                Remove
            </button>

        </li>
        `;
    });

    document.getElementById("total")
    .innerText =
    total.toLocaleString('id-ID');
}

function checkout(){

    if(cart.length === 0){

        alert("Cart masih kosong");

        return;
    }

    const total =
    cart.reduce(
        (sum,item)=>
        sum + item.price,
        0
    );

    console.log("Before Begin Checkout Push", dataLayer);

    dataLayer.push({
        event: "begin_checkout",
        value: total,
        item_count: cart.length
    });

    console.log("After Begin Checkout Push", dataLayer);

    const transactionId =
    "ORD-" + Date.now();

    const order = {

        id: orders.length + 1,

        transactionId: transactionId,

        items: [...cart],

        total: total,

        date:
        new Date().toLocaleString('id-ID')
    };

    console.log("Before Purchase Push", dataLayer);

    dataLayer.push({
        event: "purchase",
        transaction_id: transactionId,
        value: total,
        currency: "IDR",
        item_count: cart.length
    });

    console.log("After Purchase Push", dataLayer);

    console.log("purchase", {
        transaction_id: transactionId,
        value: total,
        currency: "IDR",
        item_count: cart.length
    });

    orders.push(order);

    cart = [];

    renderCart();
    renderOrders();

    alert("Checkout berhasil!");
}

function renderOrders(){

    const container =
    document.getElementById(
        "order-history"
    );

    if(orders.length === 0){

        container.innerHTML =
        "Belum ada order.";

        return;
    }

    container.innerHTML = "";

    orders.forEach(order => {

        container.innerHTML += `

        <div class="order-card">

            <h4>
                Order #${order.id}
            </h4>

            <p>
                Transaction ID:
                ${order.transactionId}
            </p>

            <p>
                Tanggal:
                ${order.date}
            </p>

            <p>
                Jumlah Item:
                ${order.items.length}
            </p>

            <p>
                Total:
                Rp ${order.total.toLocaleString('id-ID')}
            </p>

        </div>

        `;
    });
}

document
.getElementById("checkout-btn")
.addEventListener(
    "click",
    checkout
);

document
.getElementById("search")
.addEventListener(
    "input",
    function(){

        const keyword =
        this.value.toLowerCase();

        console.log("Before Search Push", dataLayer);

        dataLayer.push({
            event: "search",
            search_term: keyword
        });

        console.log("After Search Push", dataLayer);

        console.log("search", {
            search_term: keyword
        });

        const filtered =
        products.filter(product =>
            product.name
            .toLowerCase()
            .includes(keyword)
        );

        renderProducts(filtered);
    }
);

renderProducts(products);
renderCart();
renderOrders();
