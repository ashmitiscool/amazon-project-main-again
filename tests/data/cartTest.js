import { cart } from "../../data/cart-class.js";

describe('Test suite: addToCart()', () => {
  let productId1, productId2;
  beforeEach(() => {
    productId1 = '9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35';
    productId2 = 'aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f';

    spyOn(localStorage, 'setItem');
    cart.cartItems = [{
      productId: productId1,
      quantity: 1,
      deliveryOption: 1
    }]
  });
  it('adds existing product in the cart', () => {
    cart.addToCart(productId1);
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].productId).toEqual(productId1);
    expect(cart.cartItems[0].quantity).toEqual(2);
  });
  it('adds new product in the cart', () => {
    cart.addToCart(productId2);
    expect(cart.cartItems.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[1].productId).toEqual(productId2);
    expect(cart.cartItems[1].quantity).toEqual(1);
  });
})