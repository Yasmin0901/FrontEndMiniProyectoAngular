import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { ProductsService } from '../../services/product';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ProductCardComponent
  ],
  templateUrl: './menu.component.html'
})
export class MenuComponent implements OnInit {

  // ======================
  // INYECCIONES
  // ======================
  private productsService = inject(ProductsService);
  private cartService = inject(CartService);
  private cdr = inject(ChangeDetectorRef); // ⭐ FIX IMPORTANTE

  // ======================
  // ESTADOS
  // ======================
  cargando: boolean = true;

  allProducts: Product[] = [];
  filteredProducts: Product[] = [];

  selectedCategory: string = 'todos';

  // ======================
  // INIT
  // ======================
  ngOnInit(): void {
    this.cargarProductos();
  }

  // ======================
  // CARGAR PRODUCTOS
  // ======================
  cargarProductos(): void {

    this.cargando = true;

    this.productsService.getProducts().subscribe({
      next: (data) => {

        console.log('Productos desde Render:', data);

        // ⭐ IMPORTANTE:
        // crear nueva referencia para Angular
        this.allProducts = [...data];
        this.filteredProducts = [...data];

        this.cargando = false;

        // ⭐ FORZAR REFRESH UI
        this.cdr.detectChanges();
      },

      error: (err) => {
        console.error('Error API:', err);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  // ======================
  // FILTRO
  // ======================
  onCategoryChange(event: any): void {

    const category = event.target.value;
    this.selectedCategory = category;

    if (category === 'todos') {
      this.filteredProducts = [...this.allProducts];
    } else {
      this.filteredProducts =
        this.allProducts.filter(
          p => p.category === category
        );
    }

    this.cdr.detectChanges();
  }

  // ======================
  // CARRITO
  // ======================
  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    alert(`${product.name} agregado al carrito`);
  }

}