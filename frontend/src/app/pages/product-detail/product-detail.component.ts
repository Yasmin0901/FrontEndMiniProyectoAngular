import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router'; // ⭐ agregar
import { ProductsService } from '../../services/product';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule], // ⭐ agregar aquí
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);
  private cdr = inject(ChangeDetectorRef); // ⭐ clave

  product?: Product;
  cargando = true;

  ngOnInit() {

    this.route.paramMap.subscribe(params => {

      const id = Number(params.get('id'));

      if (!id) {
        this.cargando = false;
        this.cdr.detectChanges();
        return;
      }

      this.cargando = true;

      this.productsService.getProductById(id).subscribe({

        next: (data) => {
          console.log('Producto cargado:', data);

          this.product = data;
          this.cargando = false;

          // ⭐ FORZAR REFRESH DE ANGULAR
          this.cdr.detectChanges();
        },

        error: (err) => {
          console.error(err);
          this.cargando = false;
          this.cdr.detectChanges();
        }
      });

    });
  }
}