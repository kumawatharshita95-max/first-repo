import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    // Mock processing delay to simulate typing/thinking
    await new Promise((resolve) => setTimeout(resolve, 1500));

    let reply = "I'm your AI Financial Wellness Coach. That's a great question!";
    
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes("save") || lowerMsg.includes("savings")) {
      reply = "To reach your savings goals faster, try cutting down on your entertainment expenses this month. You're already 50% there for your Emergency Fund!";
    } else if (lowerMsg.includes("expense") || lowerMsg.includes("spending")) {
      reply = "Your biggest expense category this month is Rent, followed by Food. Your food spending is well within your average, keep it up!";
    } else if (lowerMsg.includes("score") || lowerMsg.includes("health")) {
      reply = "Your AI Financial Health Score is currently Excellent (85/100)! This is mainly because you've consistently tracked your expenses and saved regularly.";
    } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi")) {
      reply = "Hello! How can I assist you with your finances today? You can ask me about your recent expenses, savings goals, or ways to improve your financial health score.";
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
