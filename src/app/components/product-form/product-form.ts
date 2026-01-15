 import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StockService } from '../../services/stock';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.html']
})
 export class ProductFormComponent {

  name = '';
  quantity = 0;
  price = 0;

  constructor(private stockService: StockService) {}

  add() {
    this.stockService.addProduct({
      id: Date.now(),
      name: this.name,
      quantity: this.quantity,
      price: this.price
    });

    this.name = '';
    this.quantity = 0;
    this.price = 0;
  }
}