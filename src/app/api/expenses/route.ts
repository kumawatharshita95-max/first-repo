import { NextResponse } from "next/server";

export async function GET() {
  const mockExpenses = [
    { id: "1", title: "Grocery Shopping", amount: 120.5, category: "Food", date: "2023-11-20" },
    { id: "2", title: "Netflix Subscription", amount: 15.99, category: "Entertainment", date: "2023-11-19" },
    { id: "3", title: "Bus Pass", amount: 45.0, category: "Transport", date: "2023-11-18" },
  ];
  return NextResponse.json(mockExpenses);
}
