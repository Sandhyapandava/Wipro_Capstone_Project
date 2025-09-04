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
import { OtpRequest } from '../../../core/models/user.model';

@Component({
  selector: 'app-otp',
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
    <div class="otp-container">
      <div class="otp-background">
        <div class="otp-card">
          <div class="bank-logo">
            <mat-icon class="logo-icon">account_balance</mat-icon>
            <h1>SecureBank</h1>
          </div>
          
          <mat-card class="otp-form-card">
            <mat-card-header>
              <mat-card-title>Verify OTP</mat-card-title>
              <mat-card-subtitle>Enter the verification code sent to your email</mat-card-subtitle>
            </mat-card-header>
            
            <mat-card-content>
              <form [formGroup]="otpForm" (ngSubmit)="onSubmit()" class="otp-form">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Username</mat-label>
                  <input matInput formControlName="username" placeholder="Enter your username">
                  <mat-icon matSuffix>person</mat-icon>
                  <mat-error *ngIf="otpForm.get('username')?.hasError('required')">
                    Username is required
                  </mat-error>
                </mat-form-field>

                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>OTP Code</mat-label>
                  <input matInput formControlName="otp" placeholder="Enter 6-digit OTP" maxlength="6">
                  <mat-icon matSuffix>lock_clock</mat-icon>
                  <mat-error *ngIf="otpForm.get('otp')?.hasError('required')">
                    OTP is required
                  </mat-error>
                  <mat-error *ngIf="otpForm.get('otp')?.hasError('pattern')">
                    Please enter a valid 6-digit OTP
                  </mat-error>
                </mat-form-field>

                <button 
                  mat-raised-button 
                  color="primary" 
                  type="submit" 
                  class="otp-button"
                  [disabled]="otpForm.invalid || isLoading">
                  <mat-icon *ngIf="!isLoading">verified</mat-icon>
                  <mat-spinner *ngIf="isLoading" diameter="20"></mat-spinner>
                  {{ isLoading ? 'Verifying...' : 'Verify OTP' }}
                </button>
              </form>
            </mat-card-content>
            
            <mat-card-actions class="otp-actions">
              <button mat-button color="primary" (click)="goToLogin()">
                Back to Login
              </button>
            </mat-card-actions>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .otp-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .otp-background {
      width: 100%;
      max-width: 400px;
      padding: 20px;
    }

    .otp-card {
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

    .otp-form-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .otp-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding: 20px 0;
    }

    .full-width {
      width: 100%;
    }

    .otp-button {
      height: 48px;
      font-size: 16px;
      font-weight: 500;
      border-radius: 8px;
      margin-top: 10px;
    }

    .otp-actions {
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
      .otp-background {
        padding: 10px;
      }
      
      .bank-logo h1 {
        font-size: 24px;
      }
    }
  `]
})
export class OtpComponent {
  otpForm: FormGroup;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.otpForm = this.fb.group({
      username: ['', [Validators.required]],
      otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });
  }

  onSubmit(): void {
    if (this.otpForm.valid) {
      this.isLoading = true;
      const otpRequest: OtpRequest = this.otpForm.value;

      this.authService.verifyOtp(otpRequest).subscribe({
        next: (response) => {
          this.snackBar.open(response.message, 'Close', { duration: 3000 });
          if (response.message.includes('verified')) {
            this.router.navigate(['/auth/login']);
          }
        },
        error: (error) => {
          this.snackBar.open(error.error?.message || 'OTP verification failed', 'Close', { duration: 3000 });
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
