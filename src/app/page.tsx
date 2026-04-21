import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-24 bg-background">
      <div className="glass p-12 rounded-2xl max-w-2xl text-center space-y-6 relative overflow-hidden">
        {/* Background glow behind logo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/20 blur-3xl rounded-full pointer-events-none" />
        
        <div className="flex justify-center mb-8 relative">
          <img 
            src="/logo.png" 
            alt="AI Financial Wellness Logo" 
            className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-2xl shadow-2xl border border-cyan-500/30"
          />
        </div>
        
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 relative">
          AI Financial Wellness Coach
        </h1>
        <p className="text-muted-foreground text-lg relative">
          Master your finances with smart AI insights, expense tracking, and personalized savings goals.
        </p>
        <div className="flex gap-4 justify-center mt-8">
          <Link href="/login" className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-cyan-400 transition-colors">
            Get Started
          </Link>
          <Link href="/dashboard" className="bg-muted text-foreground px-6 py-3 rounded-lg font-medium hover:bg-muted/80 transition-colors">
            View Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
