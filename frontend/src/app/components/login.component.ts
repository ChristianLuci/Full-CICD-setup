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
      <h2>Sign in</h2>
      <input [(ngModel)]="username" placeholder="Username">
      <input [(ngModel)]="password" type="password" placeholder="Password">
      <button (click)="login()">Sign in</button>
      <p style="margin-top:10px; font-size:0.9rem; color:#666;">
        Don't have an account? <span (click)="goToRegister()" style="color:#007bff; cursor:pointer;">Sign up</span>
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
      error: () => this.error = 'Incorrect username or password'
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
