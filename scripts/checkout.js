import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutQuantity } from "./checkout/checkoutHeader.js";
import '../data/backend-practice.js'

renderCheckoutQuantity();
renderOrderSummary();
renderPaymentSummary();