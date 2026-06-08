import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutQuantity } from "./checkout/checkoutHeader.js";
import { loadProducts } from "../data/products.js";
// import '../data/backend-practice.js'

loadProducts(() => {
  renderCheckoutQuantity();
  renderOrderSummary();
  renderPaymentSummary();
})