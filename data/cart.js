/** cart format:
 * [
  * {
  *  productId: ...
  *  quantity: ...
  * }
 * ]
 */

// cart format: productId, quantity
export const cart = [];
export function getCartQuantity() {
  // return cart.length; // this doesn't work as each product can have quantity greater than 1 also
  let cartQuantity = 0;
  cart.forEach((cartObj) => {
    cartQuantity += cartObj.quantity;
  });
  return cartQuantity;
}