import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  fb = inject(FormBuilder);
  router = inject(Router);

  // Variable para controlar la animación del botón
  cargando: boolean = false;

  form = this.fb.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.minLength(5),
        Validators.maxLength(50)
      ]
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(12),
        Validators.pattern('^[a-zA-Z0-9]*$')
      ]
    ]
  });

  login() {
    if (this.form.valid) {
      this.cargando = true; // Encendemos el estado de carga y bloqueamos el botón

      // Simulamos que estamos esperando a que el servidor conteste (1.5 segundos)
      setTimeout(() => {
        // Guardamos un dato falso en el navegador para mantener la ilusión
        localStorage.setItem('usuarioActivo', 'Beto'); 
        
        this.cargando = false;
        this.router.navigate(['/menu']); // Redirigimos al menú
      }, 1500);

    } else {
      this.form.markAllAsTouched(); // Clave para mostrar los errores rojos si dejan vacío
    }
  }
}