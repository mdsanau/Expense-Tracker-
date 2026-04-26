import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ExpenseService } from './expense.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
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