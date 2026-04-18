import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private items: Product[] = [];

  constructor() {
    this.loadCart();
  }

  addToCart(product: Product) {
    this.items.push(product);
    this.saveCart();
  }

  getCart() {
    return this.items;
  }

  removeFromCart(index: number) {
    this.items.splice(index, 1);
    this.saveCart();
  }

  //  GUARDAR
  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }

  // En src/app/services/cart.ts

clearCart() {

  this.items = [];

  localStorage.removeItem('cart'); 

  return this.items;
}

  // CARGAR
  private loadCart() {
    const data = localStorage.getItem('cart');
    this.items = data ? JSON.parse(data) : [];
  }
}