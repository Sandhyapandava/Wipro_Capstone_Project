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
import { AuditService } from '../../../core/services/audit.service';
import { AuditLog } from '../../../core/models/audit.model';

@Component({
  selector: 'app-audit',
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
    <div class="audit-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Audit Log Management</mat-card-title>
          <mat-card-subtitle>Monitor system activities and user actions</mat-card-subtitle>
        </mat-card-header>
        
        <mat-card-content>
          <div class="filters">
            <mat-form-field appearance="outline">
              <mat-label>Search Audit Logs</mat-label>
              <input matInput [(ngModel)]="searchTerm" placeholder="Search by action, user, or details">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>
            
            <mat-form-field appearance="outline">
              <mat-label>Action Type</mat-label>
              <mat-select [(ngModel)]="selectedActionType">
                <mat-option value="">All</mat-option>
                <mat-option value="LOGIN">Login</mat-option>
                <mat-option value="LOGOUT">Logout</mat-option>
                <mat-option value="CREATE">Create</mat-option>
                <mat-option value="UPDATE">Update</mat-option>
                <mat-option value="DELETE">Delete</mat-option>
                <mat-option value="TRANSFER">Transfer</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>User Role</mat-label>
              <mat-select [(ngModel)]="selectedUserRole">
                <mat-option value="">All</mat-option>
                <mat-option value="CUSTOMER">Customer</mat-option>
                <mat-option value="EMPLOYEE">Employee</mat-option>
                <mat-option value="ADMIN">Admin</mat-option>
              </mat-select>
            </mat-form-field>
          </div>

          <table mat-table [dataSource]="filteredAuditLogs" matSort class="audit-table">
            <ng-container matColumnDef="id">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Log ID</th>
              <td mat-cell *matCellDef="let log">{{ log.id }}</td>
            </ng-container>

            <ng-container matColumnDef="timestamp">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Timestamp</th>
              <td mat-cell *matCellDef="let log">{{ log.timestamp | date:'short' }}</td>
            </ng-container>

            <ng-container matColumnDef="userId">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>User ID</th>
              <td mat-cell *matCellDef="let log">{{ log.userId }}</td>
            </ng-container>

            <ng-container matColumnDef="userRole">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>User Role</th>
              <td mat-cell *matCellDef="let log">
                <span [class]="'user-role ' + log.userRole.toLowerCase()">
                  {{ log.userRole }}
                </span>
              </td>
            </ng-container>

            <ng-container matColumnDef="action">
              <th mat-header-cell *matHeaderCellDef mat-sort-header>Action</th>
              <td mat-cell *matCellDef="let log">
                <span [class]="'action-type ' + log.action.toLowerCase()">
                  {{ log.action }}
                </span>
              </td>
            </ng-container>

            <ng-container matColumnDef="details">
              <th mat-header-cell *matHeaderCellDef>Details</th>
              <td mat-cell *matCellDef="let log">{{ log.details }}</td>
            </ng-container>

            <ng-container matColumnDef="ipAddress">
              <th mat-header-cell *matHeaderCellDef>IP Address</th>
              <td mat-cell *matCellDef="let log">{{ log.ipAddress }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let log">
                <button mat-icon-button color="primary" (click)="viewLogDetails(log)">
                  <mat-icon>visibility</mat-icon>
                </button>
                <button mat-icon-button color="accent" (click)="exportLog(log)">
                  <mat-icon>download</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>

          <mat-paginator [pageSizeOptions]="[5, 10, 25, 100]" aria-label="Select page of audit logs"></mat-paginator>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .audit-container {
      padding: 20px;
    }
    
    .filters {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    
    .audit-table {
      width: 100%;
      margin-bottom: 20px;
    }
    
    .user-role, .action-type {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
    }
    
    .user-role.customer {
      background-color: #e3f2fd;
      color: #1565c0;
    }
    
    .user-role.employee {
      background-color: #f3e5f5;
      color: #7b1fa2;
    }
    
    .user-role.admin {
      background-color: #e8f5e8;
      color: #2e7d32;
    }
    
    .action-type.login, .action-type.logout {
      background-color: #e8f5e8;
      color: #2e7d32;
    }
    
    .action-type.create {
      background-color: #e3f2fd;
      color: #1565c0;
    }
    
    .action-type.update {
      background-color: #fff3e0;
      color: #ef6c00;
    }
    
    .action-type.delete {
      background-color: #ffebee;
      color: #c62828;
    }
    
    .action-type.transfer {
      background-color: #f3e5f5;
      color: #7b1fa2;
    }
  `]
})
export class AuditComponent implements OnInit {
  auditLogs: AuditLog[] = [];
  filteredAuditLogs: AuditLog[] = [];
  searchTerm = '';
  selectedActionType = '';
  selectedUserRole = '';
  displayedColumns = ['id', 'timestamp', 'userId', 'userRole', 'action', 'details', 'ipAddress', 'actions'];

  constructor(private auditService: AuditService) {}

  ngOnInit(): void {
    this.loadAuditLogs();
  }

  loadAuditLogs(): void {
    this.auditService.getAllAuditLogs().subscribe({
      next: (logs) => {
        this.auditLogs = logs;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Error loading audit logs:', error);
      }
    });
  }

  applyFilters(): void {
    this.filteredAuditLogs = this.auditLogs.filter(log => {
      const matchesSearch = !this.searchTerm || 
        log.action.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        log.details.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        log.userId.toString().includes(this.searchTerm);
      
      const matchesAction = !this.selectedActionType || log.action === this.selectedActionType;
      const matchesRole = !this.selectedUserRole || log.userRole === this.selectedUserRole;
      
      return matchesSearch && matchesAction && matchesRole;
    });
  }

  viewLogDetails(log: AuditLog): void {
    console.log('View log details:', log);
    // Implement view log details
  }

  exportLog(log: AuditLog): void {
    console.log('Export log:', log);
    // Implement export log functionality
  }
}
