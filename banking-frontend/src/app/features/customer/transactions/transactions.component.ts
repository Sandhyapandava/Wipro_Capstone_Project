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
import { MatChipsModule } from '@angular/material/chips';
import { PaymentService } from '../../../core/services/payment.service';
import { Payment, PaymentStatus, TransferType } from '../../../core/models/payment.model';

@Component({
  selector: 'app-transactions',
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
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit {
  transactions: Payment[] = [];
  filteredTransactions: Payment[] = [];
  searchTerm = '';
  selectedStatus = '';
  selectedType = '';
  displayedColumns = ['id', 'fromAccount', 'toAccount', 'amount', 'transferType', 'status', 'timestamp'];

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadTransactions();
  }

  loadTransactions(): void {
    // Mock data for now - replace with actual service call
    this.transactions = [
      {
        id: 1,
        fromAccountId: 1,
        toAccountId: 2,
        amount: 500.00,
        transferType: TransferType.INTERNAL,
        status: PaymentStatus.COMPLETED,
        timestamp: new Date('2024-01-20T10:30:00')
      },
      {
        id: 2,
        fromAccountId: 2,
        toAccountId: 3,
        amount: 1000.00,
        transferType: TransferType.EXTERNAL,
        status: PaymentStatus.COMPLETED,
        timestamp: new Date('2024-01-19T15:45:00')
      }
    ];
    this.filteredTransactions = [...this.transactions];
  }

  applyFilters(): void {
    this.filteredTransactions = this.transactions.filter(transaction => {
      const matchesSearch = !this.searchTerm || 
        (transaction.id && transaction.id.toString().includes(this.searchTerm)) ||
        transaction.amount.toString().includes(this.searchTerm);
      
      const matchesStatus = !this.selectedStatus || transaction.status === this.selectedStatus;
      const matchesType = !this.selectedType || transaction.transferType === this.selectedType;
      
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

  getStatusColor(status: string): string {
    switch (status) {
      case 'COMPLETED':
        return 'primary';
      case 'PENDING':
        return 'accent';
      case 'FAILED':
        return 'warn';
      default:
        return 'primary';
    }
  }
}
