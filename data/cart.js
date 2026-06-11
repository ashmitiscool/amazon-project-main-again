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
export let cart;
loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart")) ?? [
    {
      productId: 'bc2847e9-5323-403f-b7cf-57fde044a955',
      quantity: 4,
      deliveryOption: '1'
    },
    {
      productId: 'aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f',
      quantity: 3,
      deliveryOption: '1'
    }
  ];
}

export function getCartQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartObj) => {
    cartQuantity += cartObj.quantity;
  });
  return cartQuantity;
}

export function addToCart(productId, quantityToAdd = 1) {
  // doc: addToCart(): For a given productId, read the quantity and update cart accordingly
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
  // if not already in the cart (adding new product to cart)
  if(!isAlreadyInCart) {
    const cartObject = {
      productId,
      quantity: quantityToAdd,
      deliveryOption: '1'
    }
    cart.push(cartObject);
  }
  saveCartToLocalStorage();
}

export function setQuantityTo(productId, targetQuantity) {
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
  saveCartToLocalStorage();
}

export function removeFromCart(productId) {
  // loop through cart,
  // if productId matches ItemId, delete that item from the cart
  const index = cart.findIndex(cartItem => cartItem.productId === productId);
  if(index !== -1) {
    cart.splice(index, 1);
  }
  saveCartToLocalStorage();
}

export function saveCartToLocalStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function setDeliveryOptionTo(productId, deliveryOption) {
  const cartItem = getCartItem(productId);
  cartItem.deliveryOption = deliveryOption;
}

export function getCartItem(productId) {
  const cartItem = cart.find((cartItem) => {
    return productId == cartItem.productId;
  });
  return cartItem
}

export function loadCart(callback) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    callback();
  })

  xhr.open('GET', 'https://supersimplebackend.dev/cart')
  xhr.send();
}

export async function loadCartFetch() {
  const response = await fetch('https://supersimplebackend.dev/cart');
  const mockCart = await response.text();
  console.log(mockCart);
}