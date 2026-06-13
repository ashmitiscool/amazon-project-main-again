import { orders } from "../data/orders.js";
import { formatCurrency } from "./utils/money.js";
import { formatDateFromString } from "./utils/date.js";
import { loadProductsFetch, getProduct } from "../data/products.js";
import { cart } from "../data/cart-class.js";
import { renderAmazonHeader, updateCartQuantityElem } from "./header.js";

renderAmazonHeader();

await loadProductsFetch();

let ordersHTML = '';
orders.allOrders.forEach((order) => {
  const orderHTML = /* html */ `
    <div class="order-container">          
      <div class="order-header">
        <div class="order-header-left-section">
          <div class="order-date">
            <div class="order-header-label">Order Placed:</div>
            <div>${formatDateFromString(order.orderTime)}</div>
          </div>
          <div class="order-total">
            <div class="order-header-label">Total:</div>
            <div>$${formatCurrency(order.totalCostCents)}</div>
          </div>
        </div>

        <div class="order-header-right-section">
          <div class="order-header-label">Order ID:</div>
          <div>${order.id}</div>
        </div>
      </div>

      <div class="order-details-grid js-order-details-grid">
        ${orderDetailsGridHTML(order.products, order.id)}
      </div>
    </div>
  `
  ordersHTML += orderHTML;
});
document.querySelector('.js-orders-grid')
  .innerHTML = ordersHTML;

// Buy again button functionality
document.querySelectorAll('.js-buy-again-button')
  .forEach((buyButton) => {
    buyButton.addEventListener('click', () => {
      const { productId } = buyButton.dataset;
      const originalHTML = buyButton.innerHTML;

      cart.addToCart(productId);
      updateCartQuantityElem();

      buyButton.innerHTML = `
        <span class="buy-again-message">✔ Added</span>
      `;

      setTimeout(() => {
        buyButton.innerHTML = originalHTML;
      }, 2000);
    });
  });

/** 
  "products": [
    {
      "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      "quantity": 2,
      "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z"
    },
    {
      "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      "quantity": 1,
      "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z"
    }
  ]
*/
function orderDetailsGridHTML(products, orderId) {
  let productsHTML = '';
  products.forEach((product) => {
    const { productId, quantity, estimatedDeliveryTime } = product;
    const productDetails = getProduct(productId);
    const productHTML = /* html */ `
      <div class="product-image-container">
        <img src=${productDetails.image}>
      </div>

      <div class="product-details">
        <div class="product-name">
          ${productDetails.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${formatDateFromString(estimatedDeliveryTime)}
        </div>
        <div class="product-quantity">
          Quantity: ${quantity}
        </div>
        <button class="buy-again-button js-buy-again-button button-primary" data-product-id=${productId}>
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <a href="tracking.html?orderId=${orderId}&productId=${product.productId}">
          <button class="track-package-button js-track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    `;
    productsHTML += productHTML;
  })
  return productsHTML;
}