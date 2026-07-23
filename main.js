
// main.js — TASK 01, 02, 05, 06
// This is a module (loaded via <script type="module">), 
// which lets the import line below work.

import { Product } from './product.js';

// TASK 01 & 02 — FETCH & DISPLAY + LOADING & ERROR STATES
const usersStatus = document.querySelector('#users-status');
const usersList = document.querySelector('#users-list');

// `async` lets us use `await` 
async function loadUsers() {
// try block
  try {
   // await for .json().
    const response = await fetch('https://jsonplaceholder.typicode.com/users');

    // fetch() only rejects on a NETWORK failure (e.g. no internet).
    // A 404/500 still "succeeds" 
    if (!response.ok) {
      throw new Error('Server responded with status ' + response.status);
    }

    // .json() is ALSO async
    const users = await response.json();

    // Success: hide the loading message and build one card per user.
    usersStatus.textContent = '';
    usersList.innerHTML = users
      .map(function (user) {
        return (
          '<div class="card">' +
            '<h3>' + user.name + '</h3>' +
            '<p>' + user.email + '</p>' +
          '</div>'
        );
      })
      .join('');

  } catch (error) {
    // Anything that goes wrong above (network failure, bad status,
    // bad JSON) lands here instead of crashing the page.
    usersStatus.textContent = 'Could not load the team directory. Please try again later.';
    console.error('loadUsers failed:', error);
  }
}

loadUsers();


// TASK 03 & 04 — A PRODUCT CLASS(imported) + RENDERING
const productsList = document.querySelector('#products-list');

// Three Product instances from product.js.
const products = [
  new Product('Notebook', 25),
  new Product('USB Flash Drive (32GB)', 90),
  new Product('Wireless Mouse', 150)
];

function renderProducts() {
  productsList.innerHTML = products
    .map(function (product, index) {
      // product.withTax() calls the method defined in product.js.
      return (
        '<div class="card">' +
          '<h3>' + product.name + '</h3>' +
          '<p>Price: K' + product.price.toFixed(2) + '</p>' +
          '<p>With tax (16%): K' + product.withTax().toFixed(2) + '</p>' +
          '<button class="add-to-cart-btn" data-index="' + index + '" type="button">Add to Cart</button>' +
        '</div>'
      );
    })
    .join('');
}

renderProducts();

// TASK 05 & 06 — A PERSISTENT CART & BRING IT TOGETHER
const cartList = document.querySelector('#cart-list');
const cartTotal = document.querySelector('#cart-total');
const clearCartBtn = document.querySelector('#clear-cart-btn');
const CART_STORAGE_KEY = 'week10-cart';

// loadCart() reads what is in localStorage 
function loadCart() {
  const savedCart = localStorage.getItem(CART_STORAGE_KEY);
  return savedCart ? JSON.parse(savedCart) : [];
}

// saveCart() does the reverse: turn the array into a string (JSON.stringify) 
function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// The cart 
let cart = loadCart();

// renderCart() draws the <ul> and recalculates the total
function renderCart() {
  cartList.innerHTML = cart
    .map(function (itemName) {
      return '<li>' + itemName + '</li>';
    })
    .join('');

  const total = cart.reduce(function (runningTotal, itemName) {
    const matchingProduct = products.find(function (product) {
      return product.name === itemName;
    });
    // If for some reason the product isn't found, add 0 instead of
    // crashing on undefined.withTax().
    return runningTotal + (matchingProduct ? matchingProduct.withTax() : 0);
  }, 0);

  cartTotal.textContent = 'Total: K' + total.toFixed(2);
}

// refresh shows the same cart without the user clicking anything.
renderCart();

// Event delegation: ONE listener on the container catches clicks on
// any "Add to Cart" button,
productsList.addEventListener('click', function (event) {
  if (!event.target.classList.contains('add-to-cart-btn')) {
    return; 
  }

  const productIndex = Number(event.target.dataset.index);
  const product = products[productIndex];

  cart.push(product.name);
  saveCart(cart);   // persist immediately
  renderCart();     // reflect the change on screen
});

clearCartBtn.addEventListener('click', function () {
  cart = [];
  saveCart(cart);
  renderCart();
});
