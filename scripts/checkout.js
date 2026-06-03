import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutQuantity } from "./checkout/checkoutHeader.js";
import '../data/cart-oop.js'

renderCheckoutQuantity();
renderOrderSummary();
renderPaymentSummary();