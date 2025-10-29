/* ==== Product Data (edit this!) ==== */
const products = [
  { id:1, name:"T-Shirt – Classic", price:19.99, img:"https://via.placeholder.com/300x200/0066cc/fff?text=T-Shirt" },
  { id:2, name:"Mug – Coffee Lover", price:12.50, img:"https://via.placeholder.com/300x200/00cc66/fff?text=Mug" },
  { id:3, name:"Sticker Pack", price:5.00, img:"https://via.placeholder.com/300x200/cc6600/fff?text=Stickers" },
  // Add as many as you want
];

/* ==== Cart ==== */
let cart = [];   // {id, name, price, qty}

/* ==== DOM Elements ==== */
const prodSection = document.getElementById('products');
const cartBtn     = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart   = document.getElementById('close-cart');
const cartItems   = document.getElementById('cart-items');
const cartCount   = document.getElementById('cart-count');
const cartTotal   = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');
const modal       = document.getElementById('checkout-modal');
const closeModal  = document.getElementById('close-modal');
const checkoutForm= document.getElementById('checkout-form');

/* ==== Render Products ==== */
function renderProducts() {
  prodSection.innerHTML = '';
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">$${p.price.toFixed(2)}</div>
      <button data-id="${p.id}">Add to Cart</button>
    `;
    div.querySelector('button').addEventListener('click', () => addToCart(p));
    prodSection.appendChild(div);
  });
}

/* ==== Cart Functions ==== */
function addToCart(product) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) existing.qty++;
  else cart.push({ ...product, qty:1 });
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else updateCartUI();
  }
}

function updateCartUI() {
  // count
  const totalItems = cart.reduce((s,i)=>s+i.qty,0);
  cartCount.textContent = totalItems;

  // items list
  cartItems.innerHTML = '';
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.name} × ${item.qty}</span>
      <span>$${(item.price*item.qty).toFixed(2)}</span>
      <div style="margin-left:auto; display:flex; gap:4px;">
        <button class="qty" data-id="${item.id}" data-d="-1">–</button>
        <button class="qty" data-id="${item.id}" data-d="1">+</button>
        <button class="remove" data-id="${item.id}">×</button>
      </div>
    `;
    cartItems.appendChild(li);
  });
  cartTotal.textContent = total.toFixed(2);

  // attach qty/remove handlers
  document.querySelectorAll('.qty').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = +e.target.dataset.id;
      const d  = +e.target.dataset.d;
      changeQty(id, d);
    });
  });
  document.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', e => removeFromCart(+e.target.dataset.id));
  });
}

/* ==== Sidebar Toggle ==== */
cartBtn.addEventListener('click', () => cartSidebar.classList.toggle('open'));
closeCart.addEventListener('click', () => cartSidebar.classList.remove('open'));

/* ==== Checkout Modal ==== */
checkoutBtn.addEventListener('click', () => {
  if (cart.length===0) return alert('Your cart is empty!');
  modal.classList.remove('hidden');
});
closeModal.addEventListener('click', () => modal.classList.add('hidden'));
window.addEventListener('click', e => {
  if (e.target===modal) modal.classList.add('hidden');
});

/* ==== Form Submit (replace with real payment) ==== */
checkoutForm.addEventListener('submit', async e => {
  e.preventDefault();

  // ---->  INSERT YOUR PAYMENT CODE HERE  <----
  // Example with Stripe (you'll need your Publishable Key):
  /*
  const stripe = Stripe('pk_test_XXXXXXXXXXXXXXXXXXXXXXXX');
  const {error, paymentMethod} = await stripe.createPaymentMethod({
    type: 'card',
    card: elements.getElement(CardElement),
  });
  if (error) { alert(error.message); return; }
  // Send paymentMethod.id + order details to your backend...
  */

  // For demo we just show a thank-you:
  alert('Order placed! (demo – no real payment)');
  cart = [];
  updateCartUI();
  modal.classList.add('hidden');
});

/* ==== Init ==== */
renderProducts();
updateCartUI();