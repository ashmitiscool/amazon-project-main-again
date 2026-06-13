/** Example of an order object */
/* 
  {
    "id": "0e3713e6-209f-4bef-a3e2-ca267ad830ea",
    "orderTime": "2024-02-27T20:57:02.235Z",
    "totalCostCents": 5800,
    "products": [
      {
        "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        "quantity": 2,
        "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z"
      },
      {
        "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        "quantity": 1,
        "estimatedDeliveryTime": "2024-03-01T20:57:02.235Z"
      }
    ]
  }
*/
class Orders {
  allOrders = [];

  constructor() {
    this.loadFromStorage();
  }
  
  addOrder(order) {
    this.allOrders.unshift(order);

    this.saveToLocalStorage();
  }

  saveToLocalStorage() {
    localStorage.setItem('orders', JSON.stringify(this.allOrders));
  }

  loadFromStorage() {
    this.allOrders = JSON.parse(localStorage.getItem('orders')) ?? [];
  }
}
export const orders = new Orders();

export function getOrder(orderId) {
  return orders.allOrders.find((order) => {
    return order.id === orderId;
  })
}

export function getOrderProduct(orderId, productId) {
  const order = getOrder(orderId);
  return order.products.find((product) => {
    return product.productId === productId;
  })
}