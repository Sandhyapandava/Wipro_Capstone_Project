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
import { AccountService } from '../../../core/services/account.service';
import { Account, AccountType, AccountStatus } from '../../../core/models/account.model';

@Component({
  selector: 'app-employee-accounts',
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
  templateUrl: './accounts.component.html',
  styleUrls: ['./accounts.component.scss']
})
export class EmployeeAccountsComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  accounts: Account[] = [];
  filteredAccounts: MatTableDataSource<Account> = new MatTableDataSource<Account>();
  displayedColumns: string[] = ['accountNumber', 'customerName', 'accountType', 'balance', 'status', 'actions'];
  
  searchTerm = '';
  selectedAccountType = '';
  selectedAccountStatus = '';

  constructor(
    private accountService: AccountService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadAccounts();
  }

  ngAfterViewInit() {
    this.filteredAccounts.sort = this.sort;
    this.filteredAccounts.paginator = this.paginator;
  }

  loadAccounts(): void {
    // Mock data - replace with actual service call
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
      },
      {
        id: 3,
        accountNumber: '1122334455',
        customerId: 2,
        accountType: AccountType.SAVINGS,
        balance: 10000.00,
        status: AccountStatus.ACTIVE
      }
    ];
    
    this.filteredAccounts.data = this.accounts;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onAccountTypeChange(): void {
    this.applyFilters();
  }

  onAccountStatusChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.accounts;

    if (this.searchTerm) {
      filtered = filtered.filter(account => 
        account.accountNumber.includes(this.searchTerm) ||
        account.customerId.toString().includes(this.searchTerm)
      );
    }

    if (this.selectedAccountType) {
      filtered = filtered.filter(account => account.accountType === this.selectedAccountType);
    }

    if (this.selectedAccountStatus) {
      filtered = filtered.filter(account => account.status === this.selectedAccountStatus);
    }

    this.filteredAccounts.data = filtered;
  }

  viewAccount(account: Account): void {
    this.snackBar.open(`Viewing account ${account.accountNumber}`, 'Close', { duration: 2000 });
  }

  editAccount(account: Account): void {
    this.snackBar.open(`Editing account ${account.accountNumber}`, 'Close', { duration: 2000 });
  }

  suspendAccount(account: Account): void {
    account.status = AccountStatus.SUSPENDED;
    this.snackBar.open(`Account ${account.accountNumber} suspended`, 'Close', { duration: 2000 });
    this.applyFilters();
  }

  activateAccount(account: Account): void {
    account.status = AccountStatus.ACTIVE;
    this.snackBar.open(`Account ${account.accountNumber} activated`, 'Close', { duration: 2000 });
    this.applyFilters();
  }

  getAccountTypeIcon(accountType: AccountType): string {
    switch (accountType) {
      case AccountType.SAVINGS:
        return 'savings';
      case AccountType.CURRENT:
        return 'account_balance';
      case AccountType.FIXED_DEPOSIT:
        return 'lock';
      default:
        return 'account_balance';
    }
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
}
