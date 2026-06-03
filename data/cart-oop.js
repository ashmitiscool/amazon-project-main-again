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

function Cart(localStorageKey) {
  const cart = {
    cartItems: undefined,

    loadFromStorage() {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey)) ?? [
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
    },

    saveCartToLocalStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },

    getCartItem(productId) {
      const cartItem = this.cartItems.find((cartItem) => {
        return productId == cartItem.productId;
      });
      return cartItem
    },

    getCartQuantity() {
      let cartQuantity = 0;
      this.cartItems.forEach((cartObj) => {
        cartQuantity += cartObj.quantity;
      });
      return cartQuantity;
    },

    setQuantityTo(productId, targetQuantity) {
      // * checking if the given product is already in the cart
      // loop through the cart
      // check if the current cart object's productId is same as the productId being added
      // if same, quantity = targetQuantity 
      this.cartItems.forEach((cartObject) => { 
        if(cartObject.productId === productId) { // if product already in cart
          cartObject.quantity = targetQuantity;
        }
      });
      this.saveCartToLocalStorage();
    },

    addToCart(productId, quantityToAdd = 1) {
      // doc: addToCart(): For a given productId, read the quantity and update cart accordingly
      // doc: add new item to cart if not already in it, else just update the quantity of it.

      // * checking if the given product is already in the cart
      // loop through the cart
      // check if the current cart object's productId is same as the productId being added
      // if same, quantity += quantity in dropdown
      let isAlreadyInCart = false;
      this.cartItems.forEach((cartObject) => { 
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
        this.cartItems.push(cartObject);
      }
      this.saveCartToLocalStorage();
    },

    removeFromCart(productId) {
      // loop through cart,
      // if productId matches ItemId, delete that item from the cart
      const index = this.cartItems.findIndex(cartItem => cartItem.productId === productId);
      if(index !== -1) {
        this.cartItems.splice(index, 1);
      }
      this.saveCartToLocalStorage();
    },  

    setDeliveryOptionTo(productId, deliveryOption) {
      const cartItem = this.getCartItem(productId);
      cartItem.deliveryOption = deliveryOption;
    },
  }
  return cart;
}

const normalCart = Cart('normal-cart');
const businessCart = Cart('business-cart');

normalCart.loadFromStorage();
businessCart.loadFromStorage();

normalCart.addToCart('54e0eccd-8f36-462b-b68a-8182611d9add', 9);

console.log(normalCart)
console.log(businessCart)