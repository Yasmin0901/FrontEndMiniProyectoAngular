import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  name = '';
  email = '';
  message = '';

  send() {
    console.log('Nombre:', this.name);
    console.log('Correo:', this.email);
    console.log('Mensaje:', this.message);
  }
}