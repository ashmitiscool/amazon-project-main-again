import { cart } from "../../data/cart-class.js";
import { renderAmazonHomePage } from "../scripts/amazon.js";
import { products, loadProductsFetch } from "../data/products.js";

describe('Test suite: renderAmazonHomePage()', () => {
  let productId1, productId2;

  beforeAll((done) => {
    loadProductsFetch().then(() => {
      done();
    })
  })

  beforeEach(() => {
    productId1 = 'bc2847e9-5323-403f-b7cf-57fde044a955';
    productId2 = 'aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f';

    spyOn(localStorage, 'setItem');
    cart.cartItems = [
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
    ]

    document.querySelector('.js-test-container')
      .innerHTML = /* html */ `
        <div class="js-products-grid"></div>
      `

    renderAmazonHomePage();
  })

  afterEach(() => {
    document.querySelector('.js-test-container')
      .innerHTML = /* html */ ``
  })

  it('renders all products on the homepage', () => {
    expect(document.querySelectorAll('.product-container').length)
      .toEqual(products.length);
  })

  it('renders the first product with correct content and attributes', () => {
    const firstProduct = products[0];
    const firstProductButton = document.querySelector(
      `.js-add-to-cart-button[data-product-id="${firstProduct.id}"]`
    );
    const firstProductContainer = firstProductButton.closest('.product-container');

    expect(firstProductButton).not.toBeNull();
    expect(firstProductContainer).not.toBeNull();

    const imageElement = firstProductContainer.querySelector('.product-image');
    const nameElement = firstProductContainer.querySelector('.product-name');
    const ratingStarsElement = firstProductContainer.querySelector('.product-rating-stars');
    const ratingCountElement = firstProductContainer.querySelector('.product-rating-count');
    const priceElement = firstProductContainer.querySelector('.product-price');
    const quantitySelect = firstProductContainer.querySelector(
      `.js-quantity-select-${firstProduct.id}`
    );

    expect(imageElement).not.toBeNull();
    expect(imageElement.src).toContain(firstProduct.image);
    expect(nameElement.textContent.trim()).toBe(firstProduct.name);
    expect(ratingStarsElement.src).toContain(firstProduct.getStarsURL());
    expect(ratingCountElement.textContent.trim()).toBe(String(firstProduct.rating.count));
    expect(priceElement.textContent.trim()).toBe(firstProduct.getPrice());
    expect(quantitySelect).not.toBeNull();
    expect(firstProductButton.dataset.productId).toBe(firstProduct.id);
    expect(firstProductButton.dataset.productName).toBe(firstProduct.name);
  });
})