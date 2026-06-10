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