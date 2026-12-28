import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="login-form">
      <h2>Login</h2>
      <input [(ngModel)]="username" placeholder="Usuario">
      <input [(ngModel)]="password" type="password" placeholder="Password">
      <button (click)="login()">Entrar</button>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private api: ApiService, private router: Router) {}

  login() {
    this.api.login({username: this.username, password: this.password}).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.access_token);
        this.router.navigate(['/todos']);
      },
      error: () => alert('Error de login')
    });
  }
}
