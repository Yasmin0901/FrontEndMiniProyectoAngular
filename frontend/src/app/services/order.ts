import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private http = inject(HttpClient);

  // 🎯 RUTA CORREGIDA: Debe incluir /api/cafeteria antes de /pedido
  private apiUrl = 'https://miniproyectocafeteriaangular.onrender.com/api/cafeteria/pedido';

  addOrder(pedido: any): Observable<any> {
    return this.http.post(this.apiUrl, pedido);
  }

  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}