import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-form">
      <h2>Create account</h2>
      <input [(ngModel)]="username" placeholder="Username">
      <input [(ngModel)]="password" type="password" placeholder="Password">
      <button (click)="register()">Sign up</button>
      <p style="margin-top:10px; font-size:0.9rem; color:#666;">
        Already have an account? <span (click)="goToLogin()" style="color:#007bff; cursor:pointer;">Sign in</span>
      </p>
      <p *ngIf="error" style="color:#dc3545; font-size:0.9rem;">{{ error }}</p>
      <p *ngIf="success" style="color:#28a745; font-size:0.9rem;">{{ success }}</p>
    </div>
  `
})
export class RegisterComponent {
  username = '';
  password = '';
  error = '';
  success = '';

  constructor(private api: ApiService, private router: Router) {}

  register() {
    this.api.register(this.username, this.password).subscribe({
      next: () => {
        this.success = 'Account created. You can now sign in.';
        this.error = '';
      },
      error: () => this.error = 'Could not create the account (does the user already exist?)'
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
