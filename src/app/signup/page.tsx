import Link from "next/link";
import { WalletCards } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass p-8 rounded-2xl w-full max-w-md space-y-8 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/20 blur-3xl rounded-full" />
        
        <div className="text-center space-y-2 relative">
          <div className="flex justify-center mb-6">
            <div className="h-12 w-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <WalletCards className="h-6 w-6 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
          <p className="text-muted-foreground text-sm">
            Start your financial wellness journey today
          </p>
        </div>

        <form className="space-y-4 relative">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none" htmlFor="name">Full Name</label>
            <input 
              id="name" 
              type="text" 
              placeholder="John Doe" 
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none" htmlFor="email">University Email</label>
            <input 
              id="email" 
              type="email" 
              placeholder="student@university.edu" 
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none" htmlFor="password">Password</label>
            <input 
              id="password" 
              type="password" 
              placeholder="••••••••" 
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <Link href="/dashboard" className="flex items-center justify-center h-10 w-full rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-cyan-400 transition-colors mt-6">
            Create Account
          </Link>
        </form>

        <div className="text-center text-sm relative">
          <span className="text-muted-foreground">Already have an account? </span>
          <Link href="/login" className="text-cyan-400 font-medium hover:text-cyan-300">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
