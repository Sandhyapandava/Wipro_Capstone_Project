import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { PaymentService } from '../../../core/services/payment.service';
import { Payment } from '../../../core/models/payment.model';

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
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
export class PaymentsComponent implements OnInit {
  payments: Payment[] = [];
  filteredPayments: Payment[] = [];
  searchTerm = '';
  selectedStatus = '';
  selectedTransferType = '';
  displayedColumns = ['id', 'fromAccount', 'toAccount', 'amount', 'transferType', 'status', 'timestamp', 'actions'];

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    this.paymentService.getAllPayments().subscribe({
      next: (payments) => {
        this.payments = payments;
        this.filteredPayments = [...payments];
      },
      error: (error) => {
        console.error('Error loading payments:', error);
      }
    });
  }

  applyFilters(): void {
    this.filteredPayments = this.payments.filter(payment => {
      const matchesSearch = !this.searchTerm || 
        (payment.id && payment.id.toString().includes(this.searchTerm)) ||
        payment.amount.toString().includes(this.searchTerm);
      
      const matchesStatus = !this.selectedStatus || payment.status === this.selectedStatus;
      const matchesType = !this.selectedTransferType || payment.transferType === this.selectedTransferType;
      
      return matchesSearch && matchesStatus && matchesType;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onStatusChange(): void {
    this.applyFilters();
  }

  onTypeChange(): void {
    this.applyFilters();
  }

  viewPayment(payment: Payment): void {
    console.log('View payment:', payment);
    // Implement view logic
  }

  approvePayment(payment: Payment): void {
    console.log('Approve payment:', payment);
    // Implement approve logic
  }

  rejectPayment(payment: Payment): void {
    console.log('Reject payment:', payment);
    // Implement reject logic
  }
}
