import { cart } from "../data/cart-class.js";

export function renderAmazonHeader() {
  document.querySelector('.js-amazon-header')
    .innerHTML = /* html */ `    
      <div class="amazon-header-left-section">
        <a href="amazon.html" class="header-link">
          <img class="amazon-logo"
            src="images/amazon-logo-white.png">
          <img class="amazon-mobile-logo"
            src="images/amazon-mobile-logo-white.png">
        </a>
      </div>
  
      <div class="amazon-header-middle-section">
        <input class="search-bar js-search-bar" type="text" placeholder="Search">
  
        <button class="search-button js-search-button">
          <img class="search-icon" src="images/icons/search-icon.png">
        </button>
      </div>
  
      <div class="amazon-header-right-section">
        <a class="orders-link header-link" href="orders.html">
          <span class="returns-text">Returns</span>
          <span class="orders-text">& Orders</span>
        </a>
  
        <a class="cart-link header-link" href="checkout.html">
          <img class="cart-icon" src="images/icons/cart-icon.png">
          <div class="cart-quantity js-cart-quantity">${(cart.getCartQuantity() != 0) ? cart.getCartQuantity() : ''}</div>
          <div class="cart-text">Cart</div>
        </a>
      </div>    
    `

  // search button functionality
  const searchButton = document.querySelector('.js-search-button');
  const searchBar = document.querySelector('.js-search-bar');
  searchButton.addEventListener('click', () => {
    search();
  });
  searchBar.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') {
      search();
    }
  })
}

function search() {
  const searchValue = document.querySelector('.js-search-bar').value;
  window.location.href = `/amazon.html?search=${searchValue}`;
}

export function updateCartQuantityElem() {
  const cartQuantityLabelElem = document.querySelector('.js-cart-quantity');
  const currentCartQuantity = cart.getCartQuantity();
  if(currentCartQuantity != 0)
    cartQuantityLabelElem.innerText = currentCartQuantity;
  else
    cartQuantityLabelElem.innerText = '';
}