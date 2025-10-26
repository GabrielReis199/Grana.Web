import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaymentData } from '../../shared/interfaces/payment-data.interface';
import { CreatePaymentForm } from '../../shared/interfaces/create-payment-form.interface';

@Injectable({
  providedIn: 'root'
})
export class PaymentsService {
  private readonly apiUrl = 'http://localhost:0000/api/payments';

  private http = inject(HttpClient);

  getPayments(): Observable<PaymentData[]> {
    return this.http.get<PaymentData[]>(this.apiUrl);
  }

  savePayment(paymentData: CreatePaymentForm): Observable<any> {
    const paymentRequest = {
      categoryId: paymentData.categoryId,
      description: paymentData.description,
      value: paymentData.value,
      paymentMethodId: paymentData.paymentMethodId
    };

    return this.http.post(this.apiUrl, paymentRequest);
  }
}
