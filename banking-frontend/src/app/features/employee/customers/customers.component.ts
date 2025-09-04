import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/customer.model';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatPaginatorModule,
    MatSortModule,
    FormsModule,
    ReactiveFormsModule
  ],
  template: `
    <div class="customers-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Customer Management</mat-card-title>
          <mat-card-subtitle>View and manage customer information</mat-card-subtitle>
        </mat-card-header>
        
        <mat-card-content>
          <div class="filters">
            <mat-form-field appearance="outline">
              <mat-label>Search Customers</mat-label>
              <input matInput [(ngModel)]="searchTerm" placeholder="Search by name, email, or phone">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
            
            <mat-form-field appearance="outline">
              <mat-label>KYC Status</mat-label>
              <mat-select [(ngModel)]="selectedKycStatus">
                <mat-option value="">All</mat-option>
                <mat-option value="PENDING">Pending</mat-option>
                <mat-option value="VERIFIED">Verified</mat-option>
                <mat-option value="REJECTED">Rejected</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <table mat-table [dataSource]="filteredCustomers" matSort class="customers-table">
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>ID</th>
              <td mat-cell *matCellDef="let customer">{{ customer.id }}</td>
            </ng-container>

            <ng-container matColumnDef="firstName">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>First Name</th>
              <td mat-cell *matCellDef="let customer">{{ customer.firstName }}</td>
            </ng-container>

            <ng-container matColumnDef="lastName">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Last Name</th>
              <td mat-cell *matCellDef="let customer">{{ customer.lastName }}</td>
            </ng-container>

            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Email</th>
              <td mat-cell *matCellDef="let customer">{{ customer.email }}</td>
            </ng-container>

            <ng-container matColumnDef="phone">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Phone</th>
              <td mat-cell *matCellDef="let customer">{{ customer.phone }}</td>
            </ng-container>

            <ng-container matColumnDef="kycStatus">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>KYC Status</th>
              <td mat-cell *matCellDef="let customer">
                <span [class]="'kyc-status ' + customer.kycStatus.toLowerCase()">
                  {{ customer.kycStatus }}
                </span>
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let customer">
                <button mat-icon-button color="primary" (click)="viewCustomer(customer)">
                  <mat-icon>visibility</mat-icon>
                </button>
                <button mat-icon-button color="accent" (click)="verifyKyc(customer)" 
                        *ngIf="customer.kycStatus === 'PENDING'">
                  <mat-icon>verified_user</mat-icon>
                </button>
                <button mat-icon-button color="warn" (click)="rejectKyc(customer)"
                        *ngIf="customer.kycStatus === 'PENDING'">
                  <mat-icon>person_off</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <mat-paginator [pageSizeOptions]="[5, 10, 25, 100]" aria-label="Select page of customers"></mat-paginator>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .customers-container {
      padding: 20px;
    }
    
    .filters {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    
    .customers-table {
      width: 100%;
      margin-bottom: 20px;
    }
    
    .kyc-status {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }
    
    .kyc-status.pending {
      background-color: #fff3cd;
      color: #856404;
    }
    
    .kyc-status.verified {
      background-color: #d4edda;
      color: #155724;
    }
    
    .kyc-status.rejected {
      background-color: #f8d7da;
      color: #721c24;
    }
  `]
})
export class CustomersComponent implements OnInit {
  customers: Customer[] = [];
  filteredCustomers: Customer[] = [];
  searchTerm = '';
  selectedKycStatus = '';
  displayedColumns = ['id', 'firstName', 'lastName', 'email', 'phone', 'kycStatus', 'actions'];

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.customerService.getAllCustomers().subscribe({
      next: (customers) => {
        this.customers = customers;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Error loading customers:', error);
      }
    });
  }

  applyFilters(): void {
    this.filteredCustomers = this.customers.filter(customer => {
      const matchesSearch = !this.searchTerm || 
        customer.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        customer.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        customer.phone.includes(this.searchTerm);
      
      const matchesKyc = !this.selectedKycStatus || customer.kycStatus === this.selectedKycStatus;
      
      return matchesSearch && matchesKyc;
    });
  }

  viewCustomer(customer: Customer): void {
    console.log('View customer:', customer);
    // Implement view customer details
  }

  verifyKyc(customer: Customer): void {
    console.log('Verify KYC for customer:', customer);
    // Implement KYC verification
  }

  rejectKyc(customer: Customer): void {
    console.log('Reject KYC for customer:', customer);
    // Implement KYC rejection
  }
}
