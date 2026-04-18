import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';
import { OrderService } from '../../services/order';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  items: Product[] = this.cartService.getCart();
  pickupDate: string = '';
  nombreCliente: string = ''; // Nueva variable para tu tabla

  remove(index: number) {
    this.cartService.removeFromCart(index);
    this.items = this.cartService.getCart(); // Forzar actualización visual
  }

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  checkout() {
    if (this.items.length > 0 && this.nombreCliente && this.pickupDate) {
      // 🎯 Objeto exacto para tu tabla: idpedido (auto), fecha, nombre_cliente
      const pedidoAEnviar = {
        fecha: this.pickupDate, 
        nombre_cliente: this.nombreCliente 
      };

      this.orderService.addOrder(pedidoAEnviar).subscribe({
        next: () => {
          alert('¡Gracias ' + this.nombreCliente + '! Tu pedido ha sido registrado.');
          this.cartService.clearCart(); 
          this.items = []; 
          this.router.navigate(['/history']); 
        },
        error: (err) => {
          console.error('Error en el servidor de Render:', err);
          alert('No pudimos conectar con la cafetería. Revisa tu conexión.');
        }
      });
    }
  }
}