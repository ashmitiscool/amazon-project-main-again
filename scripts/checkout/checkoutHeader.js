import { cart } from "../../data/cart-class.js";
export function renderCheckoutQuantity() {
  const cartQuantity = cart.getCartQuantity();
  document.querySelector('.js-return-to-home-link')
    .innerText = (cartQuantity !== 1) ? `${cartQuantity} items` : `${cartQuantity} item`;
}
