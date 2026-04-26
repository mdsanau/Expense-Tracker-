import { Injectable } from '@angular/core';

export interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: 'income' | 'expense';
}

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  transactions: Transaction[] = [];

  addTransaction(title: string, amount: number, type: 'income' | 'expense') {
    this.transactions.push({
      id: Date.now(), title, amount, type
    });
  }

  deleteTransaction(id: number) {
    this.transactions = this.transactions.filter(t => t.id !== id);
  }

  getBalance(): number {
    return this.transactions.reduce((acc, t) =>
      t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
  }

  getTotalIncome(): number {
    return this.transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
  }

  getTotalExpense(): number {
    return this.transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
  }
}