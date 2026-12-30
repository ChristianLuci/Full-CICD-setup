import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-password-reset',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-form">
      <h2>Reset password</h2>
      <input [(ngModel)]="username" placeholder="Username">
      <input [(ngModel)]="newPassword" type="password" placeholder="New password">
      <button (click)="reset()">Reset</button>
      <p style="margin-top:10px; font-size:0.9rem; color:#666;">
        <span (click)="goToLogin()" style="color:#007bff; cursor:pointer;">Back to sign in</span>
      </p>
      <p *ngIf="error" style="color:#dc3545; font-size:0.9rem;">{{ error }}</p>
      <p *ngIf="success" style="color:#28a745; font-size:0.9rem;">{{ success }}</p>
    </div>
  `
})
export class PasswordResetComponent {
  username = '';
  newPassword = '';
  error = '';
  success = '';

  constructor(private api: ApiService, private router: Router) {}

  reset() {
    this.api.resetPassword(this.username, this.newPassword).subscribe({
      next: () => {
        this.success = 'Password updated successfully.';
        this.error = '';
      },
      error: () => this.error = 'Could not reset the password'
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
