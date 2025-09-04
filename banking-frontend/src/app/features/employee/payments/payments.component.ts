import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentService } from '../../../core/services/payment.service';
import { Payment, PaymentStatus, TransferType } from '../../../core/models/payment.model';

@Component({
  selector: 'app-employee-payments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './payments.component.html',
  styleUrls: ['./payments.component.scss']
})
export class EmployeePaymentsComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  payments: Payment[] = [];
  filteredPayments: MatTableDataSource<Payment> = new MatTableDataSource<Payment>();
  displayedColumns: string[] = ['id', 'fromAccount', 'toAccount', 'amount', 'transferType', 'status', 'timestamp', 'actions'];
  
  searchTerm = '';
  selectedStatus = '';
  selectedTransferType = '';

  constructor(
    private paymentService: PaymentService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  ngAfterViewInit() {
    this.filteredPayments.sort = this.sort;
    this.filteredPayments.paginator = this.paginator;
  }

  loadPayments(): void {
    // Mock data - replace with actual service call
    this.payments = [
      {
        id: 1,
        fromAccountId: 1,
        toAccountId: 2,
        amount: 500.00,
        transferType: TransferType.INTERNAL,
        status: PaymentStatus.COMPLETED,
        timestamp: new Date('2024-01-15T10:30:00'),
        description: 'Monthly transfer'
      },
      {
        id: 2,
        fromAccountId: 2,
        toAccountId: 3,
        amount: 1000.00,
        transferType: TransferType.EXTERNAL,
        status: PaymentStatus.PENDING,
        timestamp: new Date('2024-01-15T14:20:00'),
        description: 'External payment'
      },
      {
        id: 3,
        fromAccountId: 1,
        toAccountId: 4,
        amount: 250.00,
        transferType: TransferType.INTERNAL,
        status: PaymentStatus.FAILED,
        timestamp: new Date('2024-01-15T16:45:00'),
        description: 'Failed transfer'
      }
    ];
    
    this.filteredPayments.data = this.payments;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onStatusChange(): void {
    this.applyFilters();
  }

  onTransferTypeChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.payments;

    if (this.searchTerm) {
      filtered = filtered.filter(payment => 
        (payment.id && payment.id.toString().includes(this.searchTerm)) ||
        payment.amount.toString().includes(this.searchTerm)
      );
    }

    if (this.selectedStatus) {
      filtered = filtered.filter(payment => payment.status === this.selectedStatus);
    }

    if (this.selectedTransferType) {
      filtered = filtered.filter(payment => payment.transferType === this.selectedTransferType);
    }

    this.filteredPayments.data = filtered;
  }

  viewPayment(payment: Payment): void {
    this.snackBar.open(`Viewing payment ${payment.id}`, 'Close', { duration: 2000 });
  }

  approvePayment(payment: Payment): void {
    payment.status = PaymentStatus.COMPLETED;
    this.snackBar.open(`Payment ${payment.id} approved`, 'Close', { duration: 2000 });
    this.applyFilters();
  }

  rejectPayment(payment: Payment): void {
    payment.status = PaymentStatus.FAILED;
    this.snackBar.open(`Payment ${payment.id} rejected`, 'Close', { duration: 2000 });
    this.applyFilters();
  }

  processPayment(payment: Payment): void {
    payment.status = PaymentStatus.COMPLETED;
    this.snackBar.open(`Payment ${payment.id} processed`, 'Close', { duration: 2000 });
    this.applyFilters();
  }

  getStatusColor(status: PaymentStatus): string {
    switch (status) {
      case PaymentStatus.COMPLETED:
        return 'primary';
      case PaymentStatus.PENDING:
        return 'accent';
      case PaymentStatus.FAILED:
        return 'warn';
      case PaymentStatus.CANCELLED:
        return 'accent';
      default:
        return 'primary';
    }
  }
}
