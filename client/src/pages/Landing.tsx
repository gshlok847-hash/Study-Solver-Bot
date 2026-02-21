import { Button } from "@/components/ui/button";
import { Sparkles, Brain, Zap, CheckCircle2 } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-2 rounded-xl">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">DoubtSnap AI</span>
          </div>
          <Button onClick={handleLogin} className="rounded-full px-6 font-semibold">
            Log In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium text-sm mb-8 animate-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="w-4 h-4" />
          <span>The Future of Learning is Here</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight animate-in slide-in-from-bottom-8 duration-700 delay-100">
          Instant Doubts,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
            Solved in Seconds.
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in slide-in-from-bottom-8 duration-700 delay-200">
          Snap a photo of any question and get instant, step-by-step solutions in Hindi or English. Powered by advanced AI.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in slide-in-from-bottom-8 duration-700 delay-300">
          <Button size="lg" className="h-14 px-8 rounded-full text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform" onClick={handleLogin}>
            Get Started for Free
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg border-2" onClick={handleLogin}>
            View Demo
          </Button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-gray-50 dark:bg-gray-900/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-card p-8 rounded-[2rem] shadow-sm border border-border/50">
              <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Instant Solutions</h3>
              <p className="text-muted-foreground leading-relaxed">
                Just point your camera and get detailed step-by-step explanations instantly. No waiting.
              </p>
            </div>
            
            <div className="bg-white dark:bg-card p-8 rounded-[2rem] shadow-sm border border-border/50">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6">
                <Brain className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">AI Tutor</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our AI understands context and explains concepts simply, just like a personal tutor.
              </p>
            </div>
            
            <div className="bg-white dark:bg-card p-8 rounded-[2rem] shadow-sm border border-border/50">
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 font-display">Exam Prep</h3>
              <p className="text-muted-foreground leading-relaxed">
                Chapter-wise questions, mock tests, and weak area analysis to ace your exams.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
