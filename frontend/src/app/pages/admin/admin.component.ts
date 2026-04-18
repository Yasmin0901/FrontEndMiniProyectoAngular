import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductsService } from '../../services/product'; // Importación ajustada a tu nombre de archivo
import { Product } from '../../models/product';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  private productsService = inject(ProductsService);
  
  products: Product[] = [];
  
  // Objeto para el formulario vinculado a los inputs mediante [(ngModel)]
  newProduct = {
    nombre: '',
    descripcion: '',
    precio: 0,
    categoria: 'bebida',
    url_imagen: ''
  };

  ngOnInit() {
    this.loadProducts();
  }

  // Carga inicial desde la base de datos
  loadProducts() {
    this.productsService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (e) => {
        console.error('Error al cargar los productos de la base de datos', e);
      }
    });
  }

  // Elimina físicamente el registro en Aiven a través de Render
  deleteProduct(id: number) {
    if(confirm('¿Estás seguro de eliminar este producto de la base de datos?')) {
      this.productsService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProducts(); // Recargamos la lista para confirmar visualmente el borrado
          alert('Producto eliminado correctamente.');
        },
        error: (err) => {
          console.error('No se pudo eliminar el producto', err);
          alert('Error al intentar borrar el registro.');
        }
      });
    }
  }

  // Guarda un nuevo registro en la base de datos
  saveProduct() {
    if (!this.newProduct.nombre || this.newProduct.precio <= 0) {
      alert('Por favor, completa el nombre y un precio válido.');
      return;
    }

    this.productsService.saveProduct(this.newProduct).subscribe({
      next: () => {
        this.loadProducts(); // Actualiza la tabla con el nuevo producto
        alert('Producto guardado exitosamente en la nube.');
        // Limpiamos el formulario
        this.newProduct = { 
          nombre: '', 
          descripcion: '', 
          precio: 0, 
          categoria: 'bebida', 
          url_imagen: '' 
        };
      },
      error: (err) => {
        console.error('Error al guardar el producto', err);
        alert('Hubo un problema al conectar con el servidor de Render.');
      }
    });
  }
}