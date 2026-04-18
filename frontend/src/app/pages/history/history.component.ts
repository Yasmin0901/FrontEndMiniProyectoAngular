import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para los Pipes
import { OrderService } from '../../services/order';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {

  private orderService = inject(OrderService);

  // Ahora es un arreglo de "Cualquier cosa" porque recibiremos un JSON complejo de la BD
  orders: any[] = []; 

  ngOnInit() {
    this.orderService.getOrders().subscribe({
      next: (datosDelServidor) => {
        this.orders = datosDelServidor;
      },
      error: (err) => {
        console.error('Error cargando el historial', err);
      }
    });
  }
}
