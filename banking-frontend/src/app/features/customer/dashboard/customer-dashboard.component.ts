import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { AccountService } from '../../../core/services/account.service';
import { PaymentService } from '../../../core/services/payment.service';
import { Account, AccountType, AccountStatus } from '../../../core/models/account.model';
import { Payment, PaymentStatus } from '../../../core/models/payment.model';

@Component({
  selector: 'app-customer-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './customer-dashboard.component.html',
  styleUrls: ['./customer-dashboard.component.scss']
})
export class CustomerDashboardComponent implements OnInit, OnDestroy {
  currentUser: any;
  accounts: Account[] = [];
  selectedAccount: Account | null = null;
  recentTransactions: Payment[] = [];
  loading = false;
  totalBalance = 0;
  private pollingSubscription?: Subscription;

  constructor(
    private authService: AuthService,
    private accountService: AccountService,
    private paymentService: PaymentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadAccounts();
    this.loadRecentTransactions();
    this.startPolling();
  }

  ngOnDestroy(): void {
    if (this.pollingSubscription) {
      this.pollingSubscription.unsubscribe();
    }
  }

  loadAccounts(): void {
    // For demo purposes, we'll use a mock customer ID
    // In real app, you'd get this from the current user's profile
    const customerId = 1; // This should come from user profile
    
    this.accountService.getAccountsByCustomerId(customerId).subscribe({
      next: (accounts) => {
        this.accounts = accounts;
        if (accounts.length > 0) {
          this.selectedAccount = accounts[0];
        }
      },
      error: (error) => {
        console.error('Error loading accounts:', error);
        this.snackBar.open('Failed to load accounts', 'Close', { duration: 3000 });
      }
    });
  }

  loadRecentTransactions(): void {
    this.paymentService.getAllPayments().subscribe({
      next: (transactions) => {
        this.recentTransactions = transactions
          .filter(t => t.status === 'COMPLETED')
          .slice(0, 5);
      },
      error: (error) => {
        console.error('Error loading transactions:', error);
      }
    });
  }

  startPolling(): void {
    // Poll every 30 seconds for updates
    this.pollingSubscription = interval(30000).subscribe(() => {
      this.loadAccounts();
      this.loadRecentTransactions();
    });
  }

  selectAccount(account: Account): void {
    this.selectedAccount = account;
  }

  getAccountTypeColor(type: AccountType): string {
    switch (type) {
      case AccountType.SAVINGS: return 'primary';
      case AccountType.CURRENT: return 'accent';
      case AccountType.FIXED_DEPOSIT: return 'warn';
      default: return 'primary';
    }
  }

  getStatusColor(status: AccountStatus | PaymentStatus): string {
    switch (status) {
      case AccountStatus.ACTIVE:
      case PaymentStatus.COMPLETED:
        return 'primary';
      case AccountStatus.SUSPENDED:
      case PaymentStatus.FAILED:
        return 'warn';
      case AccountStatus.INACTIVE:
      case PaymentStatus.PENDING:
        return 'accent';
      default:
        return 'primary';
    }
  }

  getTransactionDescription(transaction: Payment): string {
    if (transaction.transferType === 'INTERNAL') {
      return `Internal Transfer`;
    } else {
      return `External Transfer`;
    }
  }

  goToTransfers(): void {
    this.router.navigate(['/customer/transfers']);
  }

  goToTransactions(): void {
    this.router.navigate(['/customer/transactions']);
  }

  goToAccounts(): void {
    this.router.navigate(['/customer/accounts']);
  }

  goToProfile(): void {
    this.router.navigate(['/customer/profile']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
