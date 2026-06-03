import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Expense {

  expenses = signal<any[]>([]);

  constructor(private http: HttpClient) { }



  addExpense(payload: any) {

    return this.http.post(
      `${environment.apiUrl}/expenses`,
      payload
    );
  }

  updateExpense(id: string, payload: any) {

    return this.http.put(
      `${environment.apiUrl}/expenses/${id}`,
      payload
    );
  }

  loadExpenses() {

    this.http.get<any[]>(
      '${environment.apiUrl}/expenses'
    ).subscribe(res => {
      this.expenses.set(res);
    });
  }

  deleteExpense(id: string) {

    return this.http.delete(
      `${environment.apiUrl}/expenses/${id}`
    );
  }
}
