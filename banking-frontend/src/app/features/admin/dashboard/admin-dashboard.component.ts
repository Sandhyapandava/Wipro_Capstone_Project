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
  selector: 'app-admin-dashboard',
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
            <h1>Admin Dashboard</h1>
            <p class="subtitle">System Administration & Analytics</p>
          </div>
          <div class="header-actions">
            <button mat-raised-button color="primary" (click)="goToUsers()">
              <mat-icon>admin_panel_settings</mat-icon>
              User Management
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

        <!-- Management Actions -->
        <div class="management-section">
          <mat-card class="management-card">
            <mat-card-header>
              <mat-card-title>System Management</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="management-grid">
                <button mat-card class="management-item" (click)="goToUsers()">
                  <mat-icon>admin_panel_settings</mat-icon>
                  <span>User Management</span>
                </button>
                <button mat-card class="management-item" (click)="goToCustomers()">
                  <mat-icon>people</mat-icon>
                  <span>Customer Management</span>
                </button>
                <button mat-card class="management-item" (click)="goToAccounts()">
                  <mat-icon>account_balance</mat-icon>
                  <span>Account Management</span>
                </button>
                <button mat-card class="management-item" (click)="goToPayments()">
                  <mat-icon>payment</mat-icon>
                  <span>Payment Monitoring</span>
                </button>
                <button mat-card class="management-item" (click)="goToAudit()">
                  <mat-icon>security</mat-icon>
                  <span>Audit Logs</span>
                </button>
                <button mat-card class="management-item">
                  <mat-icon>settings</mat-icon>
                  <span>System Settings</span>
                </button>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- System Health -->
        <div class="system-health">
          <mat-card class="health-card">
            <mat-card-header>
              <mat-card-title>System Health</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <div class="health-indicators">
                <div class="health-item">
                  <div class="health-icon success">
                    <mat-icon>check_circle</mat-icon>
                  </div>
                  <div class="health-info">
                    <h4>API Gateway</h4>
                    <p>Operational</p>
                  </div>
                </div>
                
                <div class="health-item">
                  <div class="health-icon success">
                    <mat-icon>check_circle</mat-icon>
                  </div>
                  <div class="health-info">
                    <h4>Database</h4>
                    <p>Connected</p>
                  </div>
                </div>
                
                <div class="health-item">
                  <div class="health-icon success">
                    <mat-icon>check_circle</mat-icon>
                  </div>
                  <div class="health-info">
                    <h4>Authentication</h4>
                    <p>Active</p>
                  </div>
                </div>
                
                <div class="health-item">
                  <div class="health-icon success">
                    <mat-icon>check_circle</mat-icon>
                  </div>
                  <div class="health-info">
                    <h4>Payment Processing</h4>
                    <p>Online</p>
                  </div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </div>

        <!-- Recent Activity -->
        <div class="recent-activity">
          <mat-card class="activity-card">
            <mat-card-header>
              <mat-card-title>Recent System Activity</mat-card-title>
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
      grid-template-columns: 1fr 1fr;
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

    .management-section {
      grid-column: 1;
    }

    .management-card {
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .management-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .management-item {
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

    .management-item:hover {
      background: #e8f0ff;
      transform: translateY(-2px);
    }

    .management-item mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #667eea;
    }

    .management-item span {
      font-weight: 500;
      color: #333;
    }

    .system-health {
      grid-column: 2;
    }

    .health-card {
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }

    .health-indicators {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .health-item {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 15px;
      border: 1px solid #f0f0f0;
      border-radius: 8px;
      background: #fafafa;
    }

    .health-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      color: white;
    }

    .health-icon.success {
      background: #4caf50;
    }

    .health-icon.warning {
      background: #ff9800;
    }

    .health-icon.error {
      background: #f44336;
    }

    .health-icon mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .health-info h4 {
      margin: 0 0 5px;
      color: #333;
      font-size: 16px;
    }

    .health-info p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }

    .recent-activity {
      grid-column: 1 / -1;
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

      .management-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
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

  goToUsers(): void {
    this.router.navigate(['/admin/users']);
  }

  goToCustomers(): void {
    this.router.navigate(['/admin/customers']);
  }

  goToAccounts(): void {
    this.router.navigate(['/admin/accounts']);
  }

  goToPayments(): void {
    this.router.navigate(['/admin/payments']);
  }

  goToAudit(): void {
    this.router.navigate(['/admin/audit']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
