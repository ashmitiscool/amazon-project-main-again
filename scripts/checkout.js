import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutQuantity } from "./checkout/checkoutHeader.js";
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/backend-practice.js'

Promise.all([
  new Promise((resolve) => {
    loadProducts(() => {
      resolve();
    })
  }),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    })
  })
]).then(() => {
  renderCheckoutQuantity();
  renderOrderSummary();
  renderPaymentSummary();
})

// loadProducts(() => {
//   renderCheckoutQuantity();
//   renderOrderSummary();
//   renderPaymentSummary();
// })