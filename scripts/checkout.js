import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutQuantity } from "./checkout/checkoutHeader.js";
import { loadProductsFetch } from "../data/products.js";
import { loadCartFetch } from "../data/cart.js";

async function loadPage() {
  try {
    await Promise.all([
      loadProductsFetch(),
      loadCartFetch()
    ])
  } 
  
  catch(error) {
    console.log('An error occurred, please try again');
    console.log(error);
  }

  renderCheckoutQuantity();
  renderOrderSummary();
  renderPaymentSummary();
}
loadPage();

// Promise.all([
//   loadProductsFetch(),
//   new Promise((resolve) => {
//     loadCart(() => {
//       resolve();
//     })
//   })
// ]).then(() => {
//   renderCheckoutQuantity();
//   renderOrderSummary();
//   renderPaymentSummary();
// })