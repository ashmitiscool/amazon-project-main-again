import { getCartQuantity } from "../../data/cart.js";
export function renderCheckoutQuantity() {
  const cartQuantity = getCartQuantity();
  document.querySelector('.js-return-to-home-link')
    .innerText = (cartQuantity !== 1) ? `${cartQuantity} items` : `${cartQuantity} item`;
}
