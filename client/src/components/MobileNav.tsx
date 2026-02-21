import { Link, useLocation } from "wouter";
import { Home, Camera, GraduationCap, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Camera, label: "Ask Doubt", href: "/ask" },
    { icon: GraduationCap, label: "Exam Mode", href: "/exam" },
    { icon: User, label: "Profile", href: "/profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-card border-t border-border/50 pb-safe safe-area-inset-bottom shadow-lg shadow-black/5">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <button
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full transition-all duration-200",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <div className={cn(
                  "p-1.5 rounded-full transition-all duration-300",
                  isActive ? "bg-primary/10 translate-y-[-2px]" : ""
                )}>
                  <item.icon className={cn("w-6 h-6", isActive && "stroke-[2.5px]")} />
                </div>
                <span className="text-[10px] font-medium mt-0.5">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
