import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  private apiUrl =
    'https://miniproyectocafeteriaangular.onrender.com/api/productos';

  constructor(private http: HttpClient) {}

  // =========================
  // OBTENER TODOS
  // =========================
  getProducts(): Observable<Product[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(datos =>
        datos.map(p => ({
          id: p.idplatillo,
          name: p.nombre,
          price: p.precio,
          image: p.url_imagen,
          category: p.categoria,
          description: p.descripcion
        }))
      )
    );
  }

  // =========================
  // OBTENER POR ID
  // =========================
  getProductById(id: number): Observable<Product> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(response => {

        // ⭐ Render + MySQL devuelve array
        const p = Array.isArray(response)
          ? response[0]
          : response;

        return {
          id: p.idplatillo,
          name: p.nombre,
          price: p.precio,
          image: p.url_imagen,
          category: p.categoria,
          description: p.descripcion
        };
      })
    );
  }

  // =========================
  // CREAR
  // =========================
  saveProduct(product: any): Observable<any> {
    return this.http.post(this.apiUrl, product);
  }

  // =========================
  // ELIMINAR
  // =========================
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}