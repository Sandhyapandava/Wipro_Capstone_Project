import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { RegisterRequest, UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="register-container">
      <div class="register-background">
        <div class="register-card">
          <div class="bank-logo">
            <mat-icon class="logo-icon">account_balance</mat-icon>
            <h1>SecureBank</h1>
          </div>
          
          <mat-card class="register-form-card">
            <mat-card-header>
              <mat-card-title>Create Account</mat-card-title>
              <mat-card-subtitle>Join SecureBank today</mat-card-subtitle>
            </mat-card-header>
            
            <mat-card-content>
              <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="register-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Username</mat-label>
                  <input matInput formControlName="username" placeholder="Choose a username">
                  <mat-icon matSuffix>person</mat-icon>
                  <mat-error *ngIf="registerForm.get('username')?.hasError('required')">
                    Username is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Email</mat-label>
                  <input matInput type="email" formControlName="email" placeholder="Enter your email">
                  <mat-icon matSuffix>email</mat-icon>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('required')">
                    Email is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('email')?.hasError('email')">
                    Please enter a valid email
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Password</mat-label>
                  <input matInput type="password" formControlName="password" placeholder="Create a password">
                  <mat-icon matSuffix>lock</mat-icon>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                  <mat-error *ngIf="registerForm.get('password')?.hasError('minlength')">
                    Password must be at least 6 characters
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Role</mat-label>
                  <mat-select formControlName="role">
                    <mat-option value="CUSTOMER">Customer</mat-option>
                    <mat-option value="EMPLOYEE">Employee</mat-option>
                    <mat-option value="ADMIN">Admin</mat-option>
                  </mat-select>
                  <mat-icon matSuffix>security</mat-icon>
                  <mat-error *ngIf="registerForm.get('role')?.hasError('required')">
                    Role is required
                  </mat-error>
                </mat-form-field>

                <button 
                  mat-raised-button 
                  color="primary" 
                  type="submit" 
                  class="register-button"
                  [disabled]="registerForm.invalid || isLoading">
                  <mat-icon *ngIf="!isLoading">person_add</mat-icon>
                  <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                  {{ isLoading ? 'Creating Account...' : 'Create Account' }}
                </button>
              </form>
            </mat-card-content>
            
            <mat-card-actions class="register-actions">
              <button mat-button color="primary" (click)="goToLogin()">
                Already have an account? Sign In
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .register-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px 0;
    }

    .register-background {
      width: 100%;
      max-width: 450px;
      padding: 20px;
    }

    .register-card {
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

    .register-form-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .register-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding: 20px 0;
    }

    .full-width {
      width: 100%;
    }

    .register-button {
      height: 48px;
      font-size: 16px;
      font-weight: 500;
      border-radius: 8px;
      margin-top: 10px;
    }

    .register-actions {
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
      .register-background {
        padding: 10px;
      }
      
      .bank-logo h1 {
        font-size: 24px;
      }
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  userRoles = Object.values(UserRole);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['CUSTOMER', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const registerRequest: RegisterRequest = this.registerForm.value;

      this.authService.register(registerRequest).subscribe({
        next: (response) => {
          this.snackBar.open(response.message, 'Close', { duration: 3000 });
          if (response.message.includes('OTP')) {
            this.router.navigate(['/auth/otp']);
          }
        },
        error: (error) => {
          this.snackBar.open(error.error?.message || 'Registration failed', 'Close', { duration: 3000 });
        },
        complete: () => {
          this.isLoading = false;
        }
      });
    }
  }

  goToLogin(): void {
    this.router.navigate(['/auth/login']);
  }
}
