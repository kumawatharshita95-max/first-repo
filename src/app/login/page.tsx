import Link from "next/link";
import { WalletCards } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="glass p-8 rounded-2xl w-full max-w-md space-y-8 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-cyan-500/20 blur-3xl rounded-full" />
        
        <div className="text-center space-y-2 relative">
          <div className="flex justify-center mb-6">
            <div className="h-12 w-12 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <WalletCards className="h-6 w-6 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground text-sm">
            Enter your details to access your dashboard
          </p>
        </div>

        <form className="space-y-4 relative">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none" htmlFor="email">Email</label>
            <input 
              id="email" 
              type="email" 
              placeholder="student@university.edu" 
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium leading-none" htmlFor="password">Password</label>
              <Link href="#" className="text-sm font-medium text-cyan-400 hover:text-cyan-300">
                Forgot password?
              </Link>
            </div>
            <input 
              id="password" 
              type="password" 
              placeholder="••••••••" 
              className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
            />
          </div>
          <Link href="/dashboard" className="flex items-center justify-center h-10 w-full rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-cyan-400 transition-colors mt-6">
            Sign In
          </Link>
        </form>

        <div className="text-center text-sm relative">
          <span className="text-muted-foreground">Don&apos;t have an account? </span>
          <Link href="/signup" className="text-cyan-400 font-medium hover:text-cyan-300">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}
