import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products = [
    {id: 1, name: 'Laptop', price: 1000},
    {id: 2, name: 'Phone', price: 500},
    {id: 3, name: 'Tablet', price: 300}
  ];

  constructor() { }

  getProducts() {
    return this.products;
  }

  getProductById(id: number): any {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: {id: number, name: string, price: number}) {
    this.products.push(product);
  }

  editProduct(id: number, updatedProduct: {name: string, price: number}) {
    const product = this.getProductById(id);
    if (product) {
      product.name = updatedProduct.name;
      product.price = updatedProduct.price;
    }
  }
  
  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
}
