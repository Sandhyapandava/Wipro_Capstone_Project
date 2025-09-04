import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="login-container">
      <div class="login-background">
        <div class="login-card">
          <div class="bank-logo">
            <mat-icon class="logo-icon">account_balance</mat-icon>
            <h1>SecureBank</h1>
          </div>
          
          <mat-card class="login-form-card">
            <mat-card-header>
              <mat-card-title>Welcome Back</mat-card-title>
              <mat-card-subtitle>Sign in to your account</mat-card-subtitle>
            </mat-card-header>
            
            <mat-card-content>
              <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Username</mat-label>
                  <input matInput formControlName="username" placeholder="Enter your username">
                  <mat-icon matSuffix>person</mat-icon>
                  <mat-error *ngIf="loginForm.get('username')?.hasError('required')">
                    Username is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput type="password" formControlName="password" placeholder="Enter your password">
                  <mat-icon matSuffix>lock</mat-icon>
                  <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>

                <button 
                  mat-raised-button 
                  color="primary" 
                  type="submit" 
                  class="login-button"
                  [disabled]="loginForm.invalid || isLoading">
                  <mat-icon *ngIf="!isLoading">login</mat-icon>
                  <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                  {{ isLoading ? 'Signing In...' : 'Sign In' }}
                </button>
              </form>
            </mat-card-content>
            
            <mat-card-actions class="login-actions">
              <button mat-button color="primary" (click)="goToRegister()">
                Don't have an account? Register
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .login-background {
      width: 100%;
      max-width: 400px;
      padding: 20px;
    }

    .login-card {
      text-align: center;
    }

    .bank-logo {
      margin-bottom: 30px;
      color: white;
    }

    .logo-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 10px;
    }

    .bank-logo h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 300;
    }

    .login-form-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding: 20px 0;
    }

    .full-width {
      width: 100%;
    }

    .login-button {
      height: 48px;
      font-size: 16px;
      font-weight: 500;
      border-radius: 8px;
      margin-top: 10px;
    }

    .login-actions {
      display: flex;
      justify-content: center;
      padding: 20px;
      border-top: 1px solid #f0f0f0;
    }

    mat-card-header {
      text-align: center;
      padding: 30px 20px 0;
    }

    mat-card-title {
      font-size: 24px;
      font-weight: 600;
      color: #333;
    }

    mat-card-subtitle {
      color: #666;
      margin-top: 5px;
    }

    @media (max-width: 480px) {
      .login-background {
        padding: 10px;
      }
      
      .bank-logo h1 {
        font-size: 24px;
      }
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const loginRequest: LoginRequest = this.loginForm.value;

      this.authService.login(loginRequest).subscribe({
        next: (response) => {
          if (response.token) {
            this.authService.setToken(response.token);
            this.navigateBasedOnRole();
          } else {
            this.snackBar.open(response.message, 'Close', { duration: 3000 });
            if (response.message.includes('OTP')) {
              this.router.navigate(['/auth/otp']);
            }
          }
        },
        error: (error) => {
          this.snackBar.open(error.error?.message || 'Login failed', 'Close', { duration: 3000 });
        },
        complete: () => {
          this.isLoading = false;
        }
      });
    }
  }

  private navigateBasedOnRole(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      switch (user.role) {
        case 'CUSTOMER':
          this.router.navigate(['/customer/dashboard']);
          break;
        case 'EMPLOYEE':
          this.router.navigate(['/employee/dashboard']);
          break;
        case 'ADMIN':
          this.router.navigate(['/admin/dashboard']);
          break;
        default:
          this.router.navigate(['/auth/login']);
      }
    }
  }

  goToRegister(): void {
    this.router.navigate(['/auth/register']);
  }
}
