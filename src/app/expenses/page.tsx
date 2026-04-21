"use client";

import { useState } from "react";
import { Plus, Tag, Receipt, Utensils, PiggyBank, Bus, Film } from "lucide-react";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
};

const initialExpenses: Expense[] = [
  { id: "1", title: "Grocery Shopping", amount: 120.5, category: "Food", date: "2023-11-20" },
  { id: "2", title: "Netflix Subscription", amount: 15.99, category: "Entertainment", date: "2023-11-19" },
  { id: "3", title: "Bus Pass", amount: 45.0, category: "Transport", date: "2023-11-18" },
];

const categoryIcons: Record<string, any> = {
  Food: Utensils,
  Entertainment: Film,
  Transport: Bus,
  Other: Receipt,
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="p-6 md:p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Expenses</h1>
          <p className="text-muted-foreground">Track your spending and categorize transactions.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:bg-cyan-400 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add Expense
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Expense Form */}
        <div className={`md:col-span-1 space-y-4 ${isAdding ? "block" : "hidden md:block"}`}>
          <div className="glass p-6 rounded-xl border-cyan-500/20 sticky top-24">
            <h2 className="text-xl font-semibold mb-4">New Transaction</h2>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAdding(false); }}>
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <input required type="text" placeholder="e.g. Coffee" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-cyan-500" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Amount ($)</label>
                <input required type="number" step="0.01" placeholder="4.50" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-cyan-500" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <select className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-cyan-500">
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-primary text-primary-foreground h-10 rounded-md font-medium hover:bg-cyan-400 transition-colors mt-4">
                Save Expense
              </button>
            </form>
          </div>
        </div>

        {/* Expense List */}
        <div className="md:col-span-2 space-y-4">
          <div className="glass rounded-xl p-1">
            {expenses.map((expense) => {
              const Icon = categoryIcons[expense.category] || Receipt;
              return (
                <div key={expense.id} className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors rounded-lg border-b border-border last:border-0 group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-muted/80 text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{expense.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                        <span>{expense.date}</span>
                        <span className="flex items-center gap-1 rounded-full bg-muted px-2 py-0.5">
                          <Tag className="h-3 w-3" />
                          {expense.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-medium text-lg">
                    ${expense.amount.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
