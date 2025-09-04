import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Account } from '../models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private readonly API_URL = `${environment.apiUrl}/account`;

  constructor(private http: HttpClient) {}

  createAccount(account: Account): Observable<Account> {
    return this.http.post<Account>(this.API_URL, account);
  }

  getAllAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(this.API_URL);
  }

  getAccountById(id: number): Observable<Account> {
    return this.http.get<Account>(`${this.API_URL}/${id}`);
  }

  getAccountsByCustomerId(customerId: number): Observable<Account[]> {
    return this.http.get<Account[]>(`${this.API_URL}/customer/${customerId}`);
  }

  deleteAccount(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}
