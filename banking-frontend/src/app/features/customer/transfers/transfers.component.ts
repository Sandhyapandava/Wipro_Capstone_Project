import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AccountService } from '../../../core/services/account.service';
import { PaymentService } from '../../../core/services/payment.service';
import { Account, AccountType, AccountStatus } from '../../../core/models/account.model';
import { TransferRequest, TransferType } from '../../../core/models/payment.model';

@Component({
  selector: 'app-transfers',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  templateUrl: './transfers.component.html',
  styleUrls: ['./transfers.component.scss']
})
export class TransfersComponent implements OnInit {
  accounts: Account[] = [];
  transferForm: FormGroup;
  selectedTransferType: 'INTERNAL' | 'EXTERNAL' = 'INTERNAL';
  currentStep = 0;
  loading = false;

  constructor(
    private accountService: AccountService,
    private paymentService: PaymentService,
    private formBuilder: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.transferForm = this.formBuilder.group({
      fromAccount: ['', Validators.required],
      toAccount: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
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
  }

  onTransferTypeChange(): void {
    this.currentStep = 0;
    this.transferForm.reset();
  }

  nextStep(): void {
    if (this.currentStep < 2) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  submitTransfer(): void {
    if (this.transferForm.valid) {
      this.loading = true;
      
      const transferData: TransferRequest = {
        fromAccountId: this.transferForm.value.fromAccount,
        toAccountNumber: this.transferForm.value.toAccount,
        amount: this.transferForm.value.amount,
        transferType: this.selectedTransferType as TransferType,
        description: this.transferForm.value.description
      };

      // Mock transfer - replace with actual service call
      setTimeout(() => {
        this.loading = false;
        this.snackBar.open('Transfer completed successfully!', 'Close', { duration: 3000 });
        this.transferForm.reset();
        this.currentStep = 0;
      }, 2000);
    }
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

  getAccountDisplay(accountId: number): string {
    const account = this.accounts.find(acc => acc.id === accountId);
    return account ? `${account.accountNumber} - ${account.accountType}` : '';
  }
}
