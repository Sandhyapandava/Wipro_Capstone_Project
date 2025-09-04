import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AccountService } from '../../../core/services/account.service';
import { Account, AccountType, AccountStatus } from '../../../core/models/account.model';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.scss']
})
export class AccountsComponent implements OnInit {
  accounts: Account[] = [];
  loading: boolean = false;

  constructor(
    private accountService: AccountService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.loading = true;
    // Mock data for now - replace with actual service call
    this.accounts = [
      {
        id: 1,
        accountNumber: '1234567890',
        customerId: 1,
        accountType: AccountType.SAVINGS,
        balance: 5000.00,
        status: AccountStatus.ACTIVE
      },
      {
        id: 2,
        accountNumber: '0987654321',
        customerId: 1,
        accountType: AccountType.CURRENT,
        balance: 2500.00,
        status: AccountStatus.ACTIVE
      }
    ];
    this.loading = false;
  }

  getStatusColor(status: AccountStatus): string {
    switch (status) {
      case AccountStatus.ACTIVE:
        return 'primary';
      case AccountStatus.SUSPENDED:
        return 'warn';
      case AccountStatus.INACTIVE:
        return 'accent';
      default:
        return 'primary';
    }
  }

  viewAccountDetails(account: Account): void {
    // Navigate to account details page (to be implemented)
    console.log('View account details:', account);
  }

  goBack(): void {
    this.router.navigate(['/customer/dashboard']);
  }
}
