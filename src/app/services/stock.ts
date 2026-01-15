 import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class StockService {

  private products: Product[] = [
    { id: 1, name: 'Téléphone', quantity: 10, price: 100000 },
    { id: 2, name: 'Ordinateur', quantity: 5, price: 350000 }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(product: Product) {
    this.products.push(product);
  }

  deleteProduct(id: number) {
    this.products = this.products.filter(p => p.id !== id);
  }
}