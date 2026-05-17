/** cart format:
 * [
  * {
  *  productId: ...
  *  quantity: ...
  * }
 * ]
 */

// cart format: productId, quantity
export const cart = JSON.parse(localStorage.getItem("cart")) ?? [
  {
    productId: 'bc2847e9-5323-403f-b7cf-57fde044a955',
    quantity: 4
  },
  {
    productId: 'aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f',
    quantity: 3
  }
];
export function getCartQuantity() {
  // return cart.length; // this doesn't work as each product can have quantity greater than 1 also
  let cartQuantity = 0;
  cart.forEach((cartObj) => {
    cartQuantity += cartObj.quantity;
  });
  return cartQuantity;
}

export function updateCart(productId) {
  // doc: updateCart(): For a given productId, read the quantity and update cart accordingly
  // doc: add new item to cart if not already in it, else just update the quantity of it.

  // * checking if the given product is already in the cart
  // getting value from quantity select
  const quantityToAdd = Number(document.querySelector(`.js-quantity-select-${productId}`).value);
  // loop through the cart
  // check if the current cart object's productId is same as the productId being added
  // if same, quantity += quantity in dropdown
  let isAlreadyInCart = false;
  cart.forEach((cartObject) => { 
    if(cartObject.productId === productId) { // if product already in cart
      isAlreadyInCart = true;
      cartObject.quantity += quantityToAdd;
    }
  });
  if(!isAlreadyInCart) {
    const cartObject = {
      productId,
      quantity: quantityToAdd
    }
    cart.push(cartObject);
  }
  console.log(cart);
  saveCartToLocalStorage();
}

export function removeFromCart(productId) {
  // loop through cart,
  // if productId matches ItemId, delete that item from the cart
  const index = cart.findIndex(cartItem => cartItem.productId === productId);
  if(index !== -1) {
    cart.splice(index, 1);
  }
  console.log(`The cart now is:`);
  console.log(cart);
  saveCartToLocalStorage();
}

function saveCartToLocalStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}