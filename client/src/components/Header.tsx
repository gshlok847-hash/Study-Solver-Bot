import { Link } from "wouter";
import { Sparkles } from "lucide-react";

export function Header({ title, subtitle, showBack = false }: { title: string; subtitle?: string; showBack?: boolean }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary via-blue-600 to-secondary text-white pb-8 pt-12 px-6 rounded-b-[2rem] shadow-xl shadow-primary/20">
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/30 rounded-full blur-xl translate-y-1/3 -translate-x-1/4" />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          {showBack ? (
             <Link href="/" className="bg-white/20 p-2 rounded-xl backdrop-blur-sm hover:bg-white/30 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
             </Link>
          ) : (
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
              <Sparkles className="w-6 h-6 text-yellow-300" />
            </div>
          )}
        </div>
        
        <h1 className="text-3xl font-bold font-display tracking-tight leading-tight">{title}</h1>
        {subtitle && <p className="text-blue-50 mt-1 font-medium">{subtitle}</p>}
      </div>
    </div>
  );
}
