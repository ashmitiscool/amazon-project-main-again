import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import { cart } from "../../data/cart-class.js";


describe('Test suite: renderOrderSummary()', () => {
  let productId1, productId2;
  beforeEach(() => {
    productId1 = 'bc2847e9-5323-403f-b7cf-57fde044a955';
    productId2 = 'aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f';

    spyOn(localStorage, 'setItem');
    spyOn(localStorage, 'getItem').and.callFake((key) => {
      if(key === 'cart') {
        return JSON.stringify([
          {
            productId: productId1,
            quantity: 4,
            deliveryOption: '1'
          },
          {
            productId: productId2,
            quantity: 3,
            deliveryOption: '1'
          }
        ]);
      }
    })
    cart.loadFromStorage();

    document.querySelector('.js-test-container')
      .innerHTML = /* html */ `
        <div class="order-summary"></div>
        <div class="js-return-to-home-link"></div>
        <div class="payment-summary"></div>
      `

    renderOrderSummary();
  })

  afterEach(() => {
    document.querySelector('.js-test-container')
      .innerHTML = /* html */ ``
  })

  it('displays the cart', () => {    
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(2);

    expect(
      document.querySelector(`.js-quantity-label-${productId1}`)
        .innerText
    ).toEqual("4")

    expect(
      document.querySelector(`.js-quantity-label-${productId2}`)
        .innerText
    ).toEqual("3")
  })

  it('deletes product from cart', () => {
    document.querySelector(`.js-delete-button-${productId1}`).click();
    expect(
      document.querySelectorAll('.js-cart-item-container').length
    ).toEqual(1);

    expect(cart.cartItems.length).toEqual(1);    
  })
})