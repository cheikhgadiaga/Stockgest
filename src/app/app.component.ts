 import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Gestion de Stock</h1>
    <nav>
      <a routerLink="/">Produits</a> |
      <a routerLink="/add">Ajouter</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}