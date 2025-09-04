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
import { AuthService } from '../../../core/services/auth.service';
import { User, UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-users',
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
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm = '';
  selectedRole = '';
  selectedStatus = '';
  displayedColumns = ['id', 'username', 'email', 'role', 'status', 'lastLogin', 'actions'];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    // Mock data for now - replace with actual service call
    this.users = [
      {
        id: 1,
        username: 'admin',
        email: 'admin@bank.com',
        role: UserRole.ADMIN,
        status: 'ACTIVE',
        otpVerified: true
      },
      {
        id: 2,
        username: 'employee1',
        email: 'employee1@bank.com',
        role: UserRole.EMPLOYEE,
        status: 'ACTIVE',
        otpVerified: true
      },
      {
        id: 3,
        username: 'customer1',
        email: 'customer1@bank.com',
        role: UserRole.CUSTOMER,
        status: 'ACTIVE',
        otpVerified: true
      }
    ];
    this.filteredUsers = [...this.users];
  }

  applyFilters(): void {
    this.filteredUsers = this.users.filter(user => {
      const matchesSearch = !this.searchTerm || 
        user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        user.role.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesRole = !this.selectedRole || user.role === this.selectedRole;
      const matchesStatus = !this.selectedStatus || (user.status || 'ACTIVE') === this.selectedStatus;
      
      return matchesSearch && matchesRole && matchesStatus;
    });
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onRoleChange(): void {
    this.applyFilters();
  }

  onStatusChange(): void {
    this.applyFilters();
  }

  viewUser(user: User): void {
    console.log('View user:', user);
    // Implement view logic
  }

  editUser(user: User): void {
    console.log('Edit user:', user);
    // Implement edit logic
  }

  suspendUser(user: User): void {
    console.log('Suspend user:', user);
    // Implement suspend logic
  }

  activateUser(user: User): void {
    console.log('Activate user:', user);
    // Implement activate logic
  }

  deleteUser(user: User): void {
    console.log('Delete user:', user);
    // Implement delete logic with confirmation
  }
}
