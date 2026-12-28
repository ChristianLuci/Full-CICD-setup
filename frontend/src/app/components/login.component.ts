import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-form">
      <h2>Iniciar sesión</h2>
      <input [(ngModel)]="username" placeholder="Usuario">
      <input [(ngModel)]="password" type="password" placeholder="Contraseña">
      <button (click)="login()">Entrar</button>
      <p style="margin-top:10px; font-size:0.9rem; color:#666;">
        ¿No tienes cuenta? <span (click)="goToRegister()" style="color:#007bff; cursor:pointer;">Regístrate</span>
      </p>
      <p *ngIf="error" style="color:#dc3545; font-size:0.9rem;">{{ error }}</p>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private api: ApiService, private router: Router) {}

  login() {
    this.api.login(this.username, this.password).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.access_token);
        this.router.navigate(['/todos']);
      },
      error: () => this.error = 'Usuario o contraseña incorrectos'
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
