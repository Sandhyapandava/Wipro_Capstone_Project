import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer, KycStatus } from '../../../core/models/customer.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  currentUser: any;
  customerProfile: Customer | null = null;

  constructor(
    private authService: AuthService,
    private customerService: CustomerService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadCustomerProfile();
  }

  loadCustomerProfile(): void {
    // For demo purposes, using customer ID 1
    // In real app, you'd get this from the current user's profile
    const customerId = 1;
    
    this.customerService.getCustomerById(customerId).subscribe({
      next: (result) => {
        // Since the backend returns just a number (1 or 0), we'll create a mock profile
        if (result === 1) {
          this.customerProfile = {
            id: 1,
            fullName: 'John Doe',
            email: 'john.doe@example.com',
            phoneNumber: '+1 (555) 123-4567',
            address: '123 Main Street, City, State 12345',
            kycStatus: KycStatus.VERIFIED,
            firstName: 'John',
            lastName: 'Doe',
            phone: '+1 (555) 123-4567'
          };
        }
      },
      error: (error) => {
        console.error('Error loading customer profile:', error);
        this.snackBar.open('Failed to load profile', 'Close', { duration: 3000 });
      }
    });
  }

  getKycStatusColor(status: KycStatus): string {
    switch (status) {
      case KycStatus.VERIFIED:
        return 'primary';
      case KycStatus.PENDING:
        return 'accent';
      case KycStatus.REJECTED:
        return 'warn';
      default:
        return 'primary';
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  goBack(): void {
    this.router.navigate(['/customer/dashboard']);
  }
}
