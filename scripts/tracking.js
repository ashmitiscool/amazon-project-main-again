import { renderAmazonHeader } from "./header.js";
import { products, loadProductsFetch, getProduct } from "../data/products.js";
import { getOrderProduct, getOrder } from "../data/orders.js";
import { formatDateFromString, getDayJSObj } from "./utils/date.js";

renderAmazonHeader();

const params = new URLSearchParams(window.location.search);

const orderId = params.get('orderId');
const productId = params.get('productId');

await loadProductsFetch();

const productDetails = getProduct(productId);
const orderProduct = getOrderProduct(orderId, productId);
const order = getOrder(orderId);
console.log(order);

const { orderTime } = order;
const { estimatedDeliveryTime } = orderProduct;

const orderTimeDJS = getDayJSObj(orderTime);
const estimatedDeliveryTimeDJS = getDayJSObj(estimatedDeliveryTime);
const todayDJS = getDayJSObj();

// console.log('Order time:')
// console.log(orderTimeDJS)
// console.log('Est Delivery time:')
// console.log(estimatedDeliveryTimeDJS)
// console.log('Today time')
// console.log(todayDJS);

const progressPercentage = (
  (
    todayDJS.valueOf() - orderTimeDJS.valueOf()
  ) / (
    estimatedDeliveryTimeDJS.valueOf() - orderTimeDJS.valueOf()
  )
) * 100;
const targetProgressWidth = Math.min(Math.max(progressPercentage, 0), 100);
console.log(progressPercentage);

const orderTrackingHTML = /* html */ `
  <a class="back-to-orders-link link-primary" href="orders.html">
    View all orders
  </a>

  <div class="delivery-date">
    Arriving on ${formatDateFromString(orderProduct.estimatedDeliveryTime)}
  </div>

  <div class="product-info">
    ${productDetails.name}
  </div>

  <div class="product-info">
    Quantity: ${orderProduct.quantity}
  </div>

  <img class="product-image" src=${productDetails.image}>

  <div class="progress-labels-container">
    <div class="progress-label">
      Preparing
    </div>
    <div class="progress-label current-status">
      Shipped
    </div>
    <div class="progress-label">
      Delivered
    </div>
  </div>

  <div class="progress-bar-container">
    <div class="progress-bar"></div>
  </div>
`
document.querySelector('.order-tracking')
  .innerHTML = orderTrackingHTML;

const progressBar = document.querySelector('.progress-bar');
progressBar.style.width = '0';
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    progressBar.style.width = `${targetProgressWidth}%`;
  });
});