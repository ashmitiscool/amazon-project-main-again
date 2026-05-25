import { getCartQuantity } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import { cart } from "../../data/cart.js";
import { deliveryOptions } from '../../data/deliveryOptions.js';


export function renderPaymentSummary() {
  const cartQuantity = getCartQuantity();
  let productsTotal = 0;
  let shippingTotal = 0;
  cart.forEach((cartItem) => {
    const { productId, quantity, deliveryOption } = cartItem;
    const { deliveryPrice } = deliveryOptions[deliveryOption];
    shippingTotal += deliveryPrice;
    const product = getProduct(productId);
    const productTotal = product.priceCents * quantity;
    productsTotal += productTotal;
  })
  const totalBeforeTax = productsTotal + shippingTotal;
  const tax = totalBeforeTax * 0.1; // 10% tax
  const orderTotal = totalBeforeTax + tax;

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