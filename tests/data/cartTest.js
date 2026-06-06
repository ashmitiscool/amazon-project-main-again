import { cart } from "../../data/cart-class.js";

describe('Test suite: addToCart()', () => {
  it('adds existing product in the cart', () => {
    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.callFake((key) => {
      if(key === 'cart')
        return JSON.stringify([{
          productId: '9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35',
          quantity: 1,
          deliveryOption: 1
        }]);
    })
    cart.loadFromStorage();

    cart.addToCart('9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35');
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].productId).toEqual("9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35");
    expect(cart.cartItems[0].quantity).toEqual(2);

  });
  it('adds new product in the cart', () => {
    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.callFake((key) => {
      if(key === 'cart')
        return JSON.stringify([]);
    })
    cart.loadFromStorage();

    cart.addToCart('9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35');
    expect(cart.cartItems.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart.cartItems[0].productId).toEqual("9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35");
    expect(cart.cartItems[0].quantity).toEqual(1);
  });
})