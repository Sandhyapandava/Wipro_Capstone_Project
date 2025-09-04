import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';
import { CustomerService } from '../../../core/services/customer.service';
import { AccountService } from '../../../core/services/account.service';
import { PaymentService } from '../../../core/services/payment.service';
import { AuditService } from '../../../core/services/audit.service';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  template: `
    <div class="dashboard-container">
      <!-- Header -->
      <div class="dashboard-header">
        <div class="header-content">
          <div class="welcome-section">
            <h1>Employee Dashboard</h1>
            <p class="subtitle">Welcome back, {{ currentUser?.username }}!</p>
          </div>
          <div class="header-actions">
            <button mat-raised-button color="primary" (click)="goToCustomers()">
              <mat-icon>people</mat-icon>
              Manage Customers
            </button>
            <button mat-icon-button (click)="logout()" class="logout-btn">
              <mat-icon>logout</mat-icon>
            </button>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="dashboard-content">
        <!-- Statistics Cards -->
        <div class="stats-grid">
          <mat-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon customers">
                <mat-icon>people</mat-icon>
              </div>
              <div class="stat-info">
                <h3>{{ totalCustomers }}</h3>
                <p>Total Customers</p>
              </div>
            </div>
          </mat-card>

          <mat-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon accounts">
                <mat-icon>account_balance</mat-icon>
              </div>
              <div class="stat-info">
                <h3>{{ totalAccounts }}</h3>
                <p>Total Accounts</p>
              </div>
            </div>
          </mat-card>

          <mat-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon payments">
                <mat-icon>payment</mat-icon>
              </div>
              <div class="stat-info">
                <h3>{{ totalPayments }}</h3>
                <p>Total Payments</p>
              </div>
            </div>
          </mat-card>

          <mat-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon audit">
                <mat-icon>security</mat-icon>
              </div>
              <div class="stat-info">
                <h3>{{ totalAuditLogs }}</h3>
                <p>Audit Logs</p>
              </div>
            </div>
          </mat-card>
        </div>

        <!-- Quick Actions -->
        <div class="quick-actions">
          <mat-card class="actions-card">
            <mat-card-header>
              <mat-card-title>Quick Actions</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="actions-grid">
                <button mat-card class="action-item" (click)="goToCustomers()">
                  <mat-icon>people</mat-icon>
                  <span>Manage Customers</span>
                </button>
                <button mat-card class="action-item" (click)="goToAccounts()">
                  <mat-icon>account_balance</mat-icon>
                  <span>Manage Accounts</span>
                </button>
                <button mat-card class="action-item" (click)="goToPayments()">
                  <mat-icon>payment</mat-icon>
                  <span>View Payments</span>
                </button>
                <button mat-card class="action-item" (click)="goToAudit()">
                  <mat-icon>security</mat-icon>
                  <span>Audit Logs</span>
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Recent Activity -->
        <div class="recent-activity">
          <mat-card class="activity-card">
            <mat-card-header>
              <mat-card-title>Recent Activity</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="activity-list" *ngIf="recentAuditLogs.length > 0; else noActivity">
                <div 
                  *ngFor="let log of recentAuditLogs" 
                  class="activity-item">
                  <div class="activity-icon">
                    <mat-icon>event</mat-icon>
                  </div>
                  <div class="activity-content">
                    <div class="activity-title">{{ log.eventType }}</div>
                    <div class="activity-details">{{ log.details }}</div>
                    <div class="activity-time">{{ log.timestamp | date:'MMM dd, yyyy HH:mm' }}</div>
                  </div>
                </div>
              </div>
              <ng-template #noActivity>
                <div class="no-activity">
                  <mat-icon>event</mat-icon>
                  <p>No recent activity</p>
                </div>
              </ng-template>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      min-height: 100vh;
      background: #f5f7fa;
    }

    .dashboard-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px 0;
    }

    .header-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .welcome-section h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
    }

    .subtitle {
      margin: 5px 0 0;
      opacity: 0.9;
      font-size: 16px;
    }

    .header-actions {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .logout-btn {
      color: white;
    }

    .dashboard-content {
      max-width: 1200px;
      margin: 0 auto;
      padding: 30px 20px;
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 30px;
    }

    .stats-grid {
      grid-column: 1 / -1;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .stat-card {
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .stat-content {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 20px;
    }

    .stat-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      color: white;
    }

    .stat-icon.customers {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .stat-icon.accounts {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    }

    .stat-icon.payments {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }

    .stat-icon.audit {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    }

    .stat-icon mat-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .stat-info h3 {
      margin: 0;
      font-size: 32px;
      font-weight: 700;
      color: #333;
    }

    .stat-info p {
      margin: 5px 0 0;
      color: #666;
      font-size: 14px;
    }

    .quick-actions {
      grid-column: 1;
    }

    .actions-card {
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .actions-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .action-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      padding: 20px;
      border: none;
      border-radius: 12px;
      background: #f8f9ff;
      cursor: pointer;
      transition: all 0.3s ease;
      text-align: center;
    }

    .action-item:hover {
      background: #e8f0ff;
      transform: translateY(-2px);
    }

    .action-item mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #667eea;
    }

    .action-item span {
      font-weight: 500;
      color: #333;
    }

    .recent-activity {
      grid-column: 2;
    }

    .activity-card {
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .activity-item {
      display: flex;
      gap: 15px;
      padding: 15px;
      border: 1px solid #f0f0f0;
      border-radius: 8px;
      background: #fafafa;
    }

    .activity-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: #667eea;
      border-radius: 50%;
      color: white;
    }

    .activity-icon mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .activity-content {
      flex: 1;
    }

    .activity-title {
      font-weight: 600;
      color: #333;
      margin-bottom: 5px;
    }

    .activity-details {
      color: #666;
      font-size: 14px;
      margin-bottom: 5px;
    }

    .activity-time {
      color: #999;
      font-size: 12px;
    }

    .no-activity {
      text-align: center;
      padding: 40px 20px;
      color: #666;
    }

    .no-activity mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 10px;
      opacity: 0.5;
    }

    @media (max-width: 768px) {
      .dashboard-content {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .header-content {
        flex-direction: column;
        gap: 20px;
        text-align: center;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .actions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class EmployeeDashboardComponent implements OnInit {
  currentUser: any;
  totalCustomers = 0;
  totalAccounts = 0;
  totalPayments = 0;
  totalAuditLogs = 0;
  recentAuditLogs: any[] = [];

  constructor(
    private authService: AuthService,
    private customerService: CustomerService,
    private accountService: AccountService,
    private paymentService: PaymentService,
    private auditService: AuditService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  ngOnInit(): void {
    this.loadStatistics();
    this.loadRecentActivity();
  }

  loadStatistics(): void {
    // Load customer count
    this.customerService.getAllCustomers().subscribe({
      next: (customers) => {
        this.totalCustomers = customers.length;
      },
      error: (error) => {
        console.error('Error loading customers:', error);
      }
    });

    // Load account count
    this.accountService.getAllAccounts().subscribe({
      next: (accounts) => {
        this.totalAccounts = accounts.length;
      },
      error: (error) => {
        console.error('Error loading accounts:', error);
      }
    });

    // Load payment count
    this.paymentService.getAllPayments().subscribe({
      next: (payments) => {
        this.totalPayments = payments.length;
      },
      error: (error) => {
        console.error('Error loading payments:', error);
      }
    });

    // Load audit log count
    this.auditService.getAllAuditLogs().subscribe({
      next: (logs) => {
        this.totalAuditLogs = logs.length;
      },
      error: (error) => {
        console.error('Error loading audit logs:', error);
      }
    });
  }

  loadRecentActivity(): void {
    this.auditService.getAllAuditLogs().subscribe({
      next: (logs) => {
        this.recentAuditLogs = logs.slice(0, 5);
      },
      error: (error) => {
        console.error('Error loading recent activity:', error);
      }
    });
  }

  goToCustomers(): void {
    this.router.navigate(['/employee/customers']);
  }

  goToAccounts(): void {
    this.router.navigate(['/employee/accounts']);
  }

  goToPayments(): void {
    this.router.navigate(['/employee/payments']);
  }

  goToAudit(): void {
    this.router.navigate(['/employee/audit']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
