import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import { cart } from "../../data/cart-class.js";
import { deliveryOptions } from '../../data/deliveryOptions.js';
import { orders } from "../../data/orders.js";

export function renderPaymentSummary() {
  const cartQuantity = cart.getCartQuantity();
  let productsTotal = 0;
  let shippingTotal = 0;
  cart.getCartItems().forEach((cartItem) => {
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

      <button class="place-order-button js-place-order-button button-primary">
        Place your order
      </button>        
    `

  document.querySelector('.js-place-order-button')
    .addEventListener('click', async () => {
      // console.log('convert this to an order!');
      // refer https://supersimplebackend.dev/documentation#post-orders
      const cartJSON = {
        cart: cart.getCartItems().map(({ productId, quantity, deliveryOption }) => ({
          productId,
          quantity,
          deliveryOptionId: deliveryOption
        }))
      }

      try {
        const response = await fetch('https://supersimplebackend.dev/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(cartJSON)
        })
        const order = await response.json();
        orders.addOrder(order);

        // console.log('orders is');
        // console.log(orders);

        cart.clearCart();
        window.location.href = 'orders.html';
      }
      catch(err) {
        console.log('Error in posting order');
      }      
    })
}