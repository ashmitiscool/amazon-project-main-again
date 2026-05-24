/** cart format:
 * [
  * {
  *  productId: ...
  *  quantity: ...
  *  deliveryOption: ...
  * }
 * ]
 */

// cart format: productId, quantity
export const cart = JSON.parse(localStorage.getItem("cart")) ?? [
  {
    productId: 'bc2847e9-5323-403f-b7cf-57fde044a955',
    quantity: 4,
    deliveryOption: 1
  },
  {
    productId: 'aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f',
    quantity: 3,
    deliveryOption: 1
  }
];
export function getCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartObj) => {
    cartQuantity += cartObj.quantity;
  });
  return cartQuantity;
}

export function updateCart(productId, quantityToAdd) {
  // doc: updateCart(): For a given productId, read the quantity and update cart accordingly
  // doc: add new item to cart if not already in it, else just update the quantity of it.

  // * checking if the given product is already in the cart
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
  // if not already in the cart
  if(!isAlreadyInCart) {
    const cartObject = {
      productId,
      quantity: quantityToAdd,
      deliveryOption: 1
    }
    cart.push(cartObject);
  }
  console.log(cart);
  saveCartToLocalStorage();
}

export function setQuantityTo(productId, targetQuantity) {
  console.log("setQuantityTo() called");
  // doc: updateCart(): For a given productId, read the quantity and set the quantity to that.

  // * checking if the given product is already in the cart
  // loop through the cart
  // check if the current cart object's productId is same as the productId being added
  // if same, quantity = targetQuantity 
  let isInCart = false;
  cart.forEach((cartObject) => { 
    if(cartObject.productId === productId) { // if product already in cart
      isInCart = true;
      cartObject.quantity = targetQuantity;
    }
  });
  if(!isInCart) {
    console.log('!! The given productId is not in the cart !!');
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

export function saveCartToLocalStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function setDeliveryOptionTo(productId, deliveryOption) {
  const cartItem = getCartItem(productId);
  cartItem.deliveryOption = deliveryOption;
}

function getCartItem(productId) {
  const cartItem = cart.find((cartItem) => {
    return productId == cartItem.productId;
  });
  return cartItem
}