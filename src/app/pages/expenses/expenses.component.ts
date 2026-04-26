import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../../expense.service';

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './expenses.component.html',
  styleUrl: './expenses.component.css'
})
export class ExpensesComponent {
  title = '';
  amount = 0;
  type: 'income' | 'expense' = 'income';

  constructor(public expenseService: ExpenseService) {}

  add() {
    if (this.title.trim() && this.amount > 0) {
      this.expenseService.addTransaction(this.title, this.amount, this.type);
      this.title = '';
      this.amount = 0;
    }
  }
}