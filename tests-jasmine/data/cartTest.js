import { addToCart, cart, loadFromStorage} from "../../data/cart.js";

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
    // console.log(localStorage.getItem('cart'));

    loadFromStorage();
    addToCart('9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual("9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35");
    expect(cart[0].quantity).toEqual(2);

  });
  it('adds new product in the cart', () => {
    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.callFake((key) => {
      if(key === 'cart')
        return JSON.stringify([]);
    })
    // console.log(localStorage.getItem('cart'));

    loadFromStorage();
    addToCart('9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual("9b2d6a5e-1c73-4f88-a2b4-6e1c9d7f0a35");
    expect(cart[0].quantity).toEqual(1);
  });
})