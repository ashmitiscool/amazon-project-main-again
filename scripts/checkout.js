import dayjs from 'https://cdn.jsdelivr.net/npm/dayjs@1/+esm';
import { cart, updateCart, removeFromCart, getCartQuantity, setQuantityTo, saveCartToLocalStorage, setDeliveryOptionTo } from "../data/cart.js";
import { products, getProduct } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import { formatDate } from "./utils/date.js";
import { deliveryOptions } from '../data/deliveryOptions.js';

const today = dayjs();

function renderCheckoutQuantity() {
  const cartQuantity = getCartQuantity();
  document.querySelector('.js-return-to-home-link')
    .innerText = (cartQuantity !== 1) ? `${cartQuantity} items` : `${cartQuantity} item`;
}

// * generating the html for cart products summary at checkout
function renderOrderSummary() {
  let orderSummaryHTML = '';
  cart.forEach((cartItem) => {
    // console.log("The productId is: ", cartItem.productId);
    const product = getProduct(cartItem.productId);
    // console.log(product);
    const productHTML = /* html */ `
    <div class="cart-item-container">
      <div class="delivery-date js-selected-delivery-date-${cartItem.productId}">
        Delivery date: Tuesday, June 21
      </div>

      <div class="cart-item-details-grid">
        <img class="product-image"
          src="${product.image}">

        <div class="cart-item-details">
          <div class="product-name">
            ${product.name}
          </div>
          <div class="product-price">
            $${formatCurrency(product.priceCents)}
          </div>
          <div class="product-quantity">
            <span>
              Quantity: <span class="quantity-label js-quantity-label-${cartItem.productId}">${cartItem.quantity}</span>
            </span>
            <span class="update-quantity-link link-primary js-update-quantity-link-${cartItem.productId}"
            data-product-id="${cartItem.productId}">
              Update              
            </span>
            <input class="update-quantity-input js-update-quantity-input-${cartItem.productId} link-primary invis">
            <span class="save-link js-save-link-${cartItem.productId} link-primary invis">Save</span>
            <span class="delete-quantity-link link-primary js-delete-button-${cartItem.productId}">
              Delete
            </span>
          </div>
        </div>

        <div class="delivery-options js-delivery-options-${cartItem.productId}"></div>
      </div>
    </div>
    `;
    orderSummaryHTML += productHTML;
  });
  // console.log(orderSummaryHTML);
  // * Rendering the order summary
  document.querySelector('.order-summary').innerHTML = orderSummaryHTML;
  
  cart.forEach((cartItem) => {
    // render the delivery options for each cartItem
    renderDeliveryOptions(cartItem.productId);
    // Adding event listeners for delete buttons:
    document.querySelector(`.js-delete-button-${cartItem.productId}`)
      .addEventListener('click', () => {
        removeFromCart(cartItem.productId);
        renderCheckoutPage();
      });

    // update link functionality
    const updateLink = document.querySelector(`.js-update-quantity-link-${cartItem.productId}`);
    updateLink.addEventListener('click', () => {
      const productId = updateLink.dataset.productId;
      displayQuantitySelect(productId);
    });

    // save link onclick functionality
    document.querySelector(`.js-save-link-${cartItem.productId}`)
      .addEventListener('click', () => {
        saveNewQuantity(cartItem.productId);
      })
    document.querySelector(`.js-update-quantity-input-${cartItem.productId}`)
      .addEventListener('keydown', (e) => {
        console.log(e.key);
        if(e.key == 'Enter')
          saveNewQuantity(cartItem.productId);
      })

    // delivery options / radio buttons functionality
    document.querySelectorAll(`.js-delivery-option-input-${cartItem.productId}`)
      .forEach((deliveryOptionElement) => {
        deliveryOptionElement.addEventListener('click', () => {
          // cartItem.deliveryOption = deliveryOptionElement.dataset.deliveryOption;
          setDeliveryOptionTo(cartItem.productId, deliveryOptionElement.dataset.deliveryOption);
          saveCartToLocalStorage();
          setFinalDeliveryDate();
          renderPaymentSummary();
        })
      })
  })
  setFinalDeliveryDate();
  setDeliveryOptions();
}
renderCheckoutPage();

function renderDeliveryOptions(productId) {
  let deliveryOptionsHTML = /* html */ `
    <div class="delivery-options-title">
      Choose a delivery option:
    </div>
  `;
  Object.entries(deliveryOptions).forEach(([deliveryOption, deliveryObject]) => {
    const { deliveryTime, deliveryPrice } = deliveryObject;
    const deliveryOptionHTML = /* html */ `
      <div class="delivery-option">
        <input type="radio"
          class="delivery-option-input js-delivery-option-input-${productId} js-delivery-option-${deliveryOption}-${productId}"
          name="delivery-radio-${productId}"
          data-delivery-days="${deliveryTime}" data-delivery-option="${deliveryOption}">
        <div>
          <div class="delivery-option-date js-${deliveryTime}-days-delivery-${productId}">
            ${formatDate(today, deliveryTime)}
          </div>
          <div class="delivery-option-price">
            ${
              (deliveryPrice == 0) ? 'FREE Shipping' : `$${formatCurrency(deliveryPrice)} - Shipping`
            }
          </div>
        </div>
      </div>
    `
    deliveryOptionsHTML += deliveryOptionHTML;
  })
  document.querySelector(`.js-delivery-options-${productId}`)
    .innerHTML = deliveryOptionsHTML;
}
// renderDeliveryOptions();

function renderCheckoutPage() {
  // doc: fully renders the whole checkout page
  renderCheckoutQuantity();
  renderOrderSummary();
  renderPaymentSummary();
}

function renderPaymentSummary() {
  const cartQuantity = getCartQuantity();
  let productsTotal = 0;
  let shippingTotal = 0;
  cart.forEach((cartItem) => {
    const { productId, quantity, deliveryOption } = cartItem;
    const { deliveryPrice } = deliveryOptions[deliveryOption];
    // console.log(deliveryPrice);
    shippingTotal += deliveryPrice;
    const product = getProduct(productId);
    // console.log(product.priceCents);
    const productTotal = product.priceCents * quantity;
    // console.log(productTotal);
    productsTotal += productTotal;
  })
  // console.log(shippingTotal);
  const totalBeforeTax = productsTotal + shippingTotal;
  // console.log(totalBeforeTax);
  const tax = totalBeforeTax * 0.1; // 10% tax
  const orderTotal = totalBeforeTax + tax;
  // console.log(orderTotal);

  document.querySelector('.payment-summary')
    .innerHTML = /* html */ `     
      <div class="payment-summary-title">
        Order Summary
      </div>

      <div class="payment-summary-row">
        <div>Items (${cartQuantity}):</div>
        <div class="payment-summary-money">$${formatCurrency(productsTotal)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">$${formatCurrency(shippingTotal)}</div>
      </div>

      <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${formatCurrency(totalBeforeTax)}</div>
      </div>

      <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${formatCurrency(tax)}</div>
      </div>

      <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">$${formatCurrency(orderTotal)}</div>
      </div>

      <button class="place-order-button button-primary">
        Place your order
      </button>        
    `
}

function displayQuantitySelect(productId) {
  const quantityLabel = document.querySelector(`.js-quantity-label-${productId}`);
    quantityLabel.classList.add('invis');
  const quantityInput = document.querySelector(`.js-update-quantity-input-${productId}`);
    quantityInput.value = quantityLabel.innerText;
    quantityInput.classList.remove('invis');
  document.querySelector(`.js-save-link-${productId}`)
    .classList.remove('invis');
  document.querySelector(`.js-delete-button-${productId}`)
    .classList.add('invis');
  document.querySelector(`.js-update-quantity-link-${productId}`)
    .classList.add('invis');
}

function saveNewQuantity(productId) {
  // console.log('working');
  console.log(document.querySelector(`.js-update-quantity-input-${productId}`).value);
  const quantityToChangeTo = Number(document.querySelector(`.js-update-quantity-input-${productId}`).value);
  if(quantityToChangeTo >= 0 && quantityToChangeTo < 1000)
    setQuantityTo(productId, quantityToChangeTo);
  renderCheckoutPage();
}

function setFinalDeliveryDate() {
  // console.log(cart);
  cart.forEach((cartItem) => {
    // console.log(cartItem.deliveryOption)
    const { deliveryOption } = cartItem;
    const { deliveryTime } = deliveryOptions[deliveryOption];
    const finalDeliveryDate = formatDate(today, deliveryTime);
    document.querySelector(`.js-selected-delivery-date-${cartItem.productId}`)
      .innerText = `Delivery date: ${finalDeliveryDate}`;
  })
}

function setDeliveryOptions() {
  cart.forEach((cartItem) => {
    document.querySelector(`.js-delivery-option-${cartItem.deliveryOption}-${cartItem.productId}`)
      .checked = true;
  });
}