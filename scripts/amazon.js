import {cart, getCartQuantity} from "../data/cart.js";
import {products} from "../data/products.js"

let productsHTML = '';

let addedToCartTimeoutIdObj = {}; // {productId: timeoutId}

// generating the HTML
products.forEach((product) => {
  const productHTML = /* html */ `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image"
          src="${product.image}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars"
          src="images/ratings/rating-${product.rating.stars * 10}.png">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>

      <div class="product-price">
        $${(product.priceCents / 100).toFixed(2)}
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-select-${product.id}">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div class="product-spacer"></div>

      <div class="added-to-cart js-added-to-cart-${product.id}">
        <img src="images/icons/checkmark.png">
        Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id='${product.id}' data-product-name='${product.name}'>
        Add to Cart
      </button>
    </div>
  `;
  productsHTML += productHTML;
});
document.querySelector('.js-products-grid')
  .innerHTML = productsHTML;

// update the cart quantity label on initial startup
updateCartQuantityElem();

initializeAddToCartButtons();
// * add to cart functionality
function initializeAddToCartButtons() {
  // doc: adds event listeners to all the "Add To Cart" buttons on every product
  // ! only executed once when page is loaded at the start
  document.querySelectorAll('.js-add-to-cart-button')
    .forEach((buttonElement) => {
      // on clicking add to cart button functionality
      buttonElement.addEventListener('click', () => {
        const {productId} = buttonElement.dataset;
        // doc: updateCart(): For a given productId, read the quantity and update cart accordingly
        updateCart(productId);
        // change the cart quantity element above the cart icon to updated cart quantity
        updateCartQuantityElem();
        // display the "Added to cart" toast after product added to cart
        displayAddedToast(productId);
      });
    });
}

function displayAddedToast(productId) {
  // doc: displays "Added To Cart" below the product you just added to cart
  // doc: displays on a product using its productId
  document.querySelector(`.js-added-to-cart-${productId}`)
    .classList.add('opacity1');
    // remove the previous to create a new timeout
    clearTimeout(addedToCartTimeoutIdObj[productId]);
  addedToCartTimeoutIdObj[productId] = setTimeout(() => {
    document.querySelector(`.js-added-to-cart-${productId}`)
      .classList.remove('opacity1');
  }, 2000)

}

function updateCart(productId) {
  // doc: updateCart(): For a given productId, read the quantity and update cart accordingly

  // * checking if the given product is already in the cart
  // getting value from quantity select
  const quantityToAdd = Number(document.querySelector(`.js-quantity-select-${productId}`).value);
  // loop through the cart
  // check if the current cart object's productId is same as the productId being added
  // if same, quantity += quantity in dropdown
  let isAlreadyInCart = false;
  cart.forEach((cartObject) => { 
    if(cartObject.productId === productId) { // if product already in cart
      isAlreadyInCart = true;
      cartObject.quantity += quantityToAdd;
    }
  });
  if(!isAlreadyInCart) {
    const cartObject = {
      productId,
      quantity: quantityToAdd
    }
    cart.push(cartObject);
  }
  console.log(cart);
}

function updateCartQuantityElem() {
  const cartQuantityLabelElem = document.querySelector('.js-cart-quantity');
  const currentCartQuantity = getCartQuantity();
  cartQuantityLabelElem.innerText = currentCartQuantity;
}
