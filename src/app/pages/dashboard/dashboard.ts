import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Expense } from '../../services/expense';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  title = '';
  amount = '';
  category = '';

  isEditMode = false;
  editId = '';

  constructor(
    public expenseService: Expense,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.expenseService.loadExpenses();
  }

  resetForm() {

    this.title = '';
    this.amount = '';
    this.category = '';

    this.editId = '';

    this.isEditMode = false;
  }


  addExpense() {

    const payload = {
      title: this.title,
      amount: Number(this.amount),
      category: this.category
    };

    if (this.isEditMode) {

      this.expenseService
        .updateExpense(this.editId, payload)
        .subscribe(() => {

          this.expenseService.loadExpenses();

          this.resetForm();

          alert('Updated successfully 🔥');
        });

      return;
    }

    this.expenseService
      .addExpense(payload)
      .subscribe(() => {

        this.expenseService.loadExpenses();

        this.resetForm();

        alert('Added successfully 🔥');
      });
  }

  editExpense(expense: any) {

    this.title = expense.title;
    this.amount = expense.amount;
    this.category = expense.category;

    this.editId = expense._id;

    this.isEditMode = true;
  }

  deleteExpense(id: string) {

    if (!confirm('Delete this expense?')) {
      return;
    }

    this.expenseService
      .deleteExpense(id)
      .subscribe(() => {

        this.expenseService.loadExpenses();

        alert('Deleted successfully 🔥');
      });
  }

  logout(){
    localStorage.removeItem('token');
    this.router.navigate(['/']);
  }

}
