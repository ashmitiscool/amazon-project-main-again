import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutQuantity } from "./checkout/checkoutHeader.js";
import { loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage() {
  // await loadProductsFetch();
  // await new Promise((resolve) => {
  //   loadCart(() => {
  //     resolve();
  //   })
  // });

  await Promise.all([
    loadProductsFetch(),
    new Promise((resolve) => {
      loadCart(() => {
        resolve();
      })
    })
  ])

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