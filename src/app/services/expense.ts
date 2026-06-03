import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Expense {

  expenses = signal<any[]>([]);

  constructor(private http: HttpClient) { }



  addExpense(payload: any) {

    return this.http.post(
      'http://localhost:3000/expenses',
      payload
    );
  }

  updateExpense(id: string, payload: any) {

    return this.http.put(
      `http://localhost:3000/expenses/${id}`,
      payload
    );
  }

  loadExpenses() {

    this.http.get<any[]>(
      'http://localhost:3000/expenses'
    ).subscribe(res => {
      this.expenses.set(res);
    });
  }

  deleteExpense(id: string) {

    return this.http.delete(
      `http://localhost:3000/expenses/${id}`
    );
  }
}
