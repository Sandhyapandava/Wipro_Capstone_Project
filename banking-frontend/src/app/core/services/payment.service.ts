import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Payment, TransferRequest } from '../models/payment.model';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private readonly API_URL = `${environment.apiUrl}/payment`;

  constructor(private http: HttpClient) {}

  makePayment(payment: Payment): Observable<Payment> {
    return this.http.post<Payment>(this.API_URL, payment);
  }

  makeTransfer(transfer: TransferRequest): Observable<Payment> {
    return this.http.post<Payment>(`${this.API_URL}/transfer`, transfer);
  }

  getAllPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(this.API_URL);
  }

  getPaymentById(id: number): Observable<Payment> {
    return this.http.get<Payment>(`${this.API_URL}/${id}`);
  }
}
