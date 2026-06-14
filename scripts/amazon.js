import { cart } from "../data/cart-class.js";
import { products, loadProductsFetch } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { updateCartQuantityElem } from "./header.js";

let addedToCartTimeoutIdObj = {}; // {productId: timeoutId}

export async function renderAmazonHomePage() {
  await loadProductsFetch();
  let filteredProducts = products;
  const params = new URLSearchParams(window.location.search);
  const searchValue = params.get('search');
  if(searchValue) {
    // filtering the products to the search params
    filteredProducts = products.filter((productDetails) => {
      const productNameLC = productDetails.name.toLowerCase();
      const searchValueLC = searchValue.toLowerCase();

      /** Example of keywords:
        [
          "bag",
          "backpack",
          "pack"
        ]
       */
      const { keywords } = productDetails;
      const keywordsLC = keywords.map(keyword => keyword.toLowerCase());

      if(productNameLC.includes(searchValueLC) || keywordsLC.includes(searchValueLC)) {
        return true;
      }
      return false;
    })
  }


  let productsHTML = '';

  // building productsHTML
  filteredProducts.forEach((product) => {
    const productHTML = /* html */ `
      <div class="product-container js-product-container">
        <div class="product-image-container">
          <img class="product-image"
            src="${product.image}">
        </div>

        <div class="product-name limit-text-to-2-lines">
          ${product.name}
        </div>

        <div class="product-rating-container">
          <img class="product-rating-stars"
            src=${product.getStarsURL()}>
          <div class="product-rating-count link-primary">
            ${product.rating.count}
          </div>
        </div>

        <div class="product-price">        
          ${product.getPrice()}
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

        ${product.extraInfoHTML()}

        <div class="product-spacer"></div>

        <div class="added-to-cart js-added-to-cart-${product.id}">
          <img src="images/icons/checkmark.png">
          Added
        </div>

        <button class="add-to-cart-button button-primary js-add-to-cart-button" data-product-id='${product.id}'>
          Add to Cart
        </button>
      </div>
    `;
    productsHTML += productHTML;
  });
  document.querySelector('.js-products-grid')
    .innerHTML = productsHTML;

  initializeAddToCartButtons();
}

// * add to cart functionality
function initializeAddToCartButtons() {
  // doc: adds event listeners to all the "Add To Cart" buttons on every product
  // ! only executed once when page is loaded at the start
  document.querySelectorAll('.js-add-to-cart-button')
    .forEach((buttonElement) => {
      // on clicking add to cart button functionality
      buttonElement.addEventListener('click', () => {
        const {productId} = buttonElement.dataset;
        const quantityToAdd = document.querySelector(`.js-quantity-select-${productId}`).value;
        // doc: addToCart(): For a given productId, read the quantity and update cart accordingly
        cart.addToCart(productId, Number(quantityToAdd));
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