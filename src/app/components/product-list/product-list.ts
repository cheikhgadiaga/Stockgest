 import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StockService } from '../../services/stock';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html'
})
export class ProductListComponent {

  products: Product[];

  constructor(private stockService: StockService) {
    this.products = this.stockService.getProducts();
  }

  delete(id: number) {
    this.stockService.deleteProduct(id);
    this.products = this.stockService.getProducts();
  }
}