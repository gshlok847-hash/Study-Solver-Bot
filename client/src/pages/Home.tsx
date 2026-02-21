import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { useExamAnalysis } from "@/hooks/use-analysis";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Camera, BookOpen, Clock, ChevronRight, Trophy, Flame, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { user } = useAuth();
  const { data: profile, isLoading } = useProfile();
  const { data: analysis } = useExamAnalysis();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <Header 
        title={`Namaste, ${user?.firstName || 'Student'}!`} 
        subtitle="Ready to learn something new today?" 
      />

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="px-4 -mt-6 relative z-20 space-y-6"
      >
        {/* AI Analysis Card */}
        {analysis?.suggestion && (
          <motion.div variants={item}>
            <Card className="border-none shadow-lg shadow-primary/10 overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5 border-l-4 border-l-primary">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-2.5 rounded-xl">
                    <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-primary mb-1 uppercase tracking-wider">AI तैयारी विश्लेषक</h3>
                    <p className="text-foreground text-sm font-medium leading-relaxed">
                      {analysis.suggestion}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Quote Card */}
        <motion.div variants={item}>
          <Card className="border-none shadow-lg shadow-black/5 overflow-hidden">
            <CardContent className="p-6 bg-white dark:bg-card">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-2xl">
                  <Flame className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Daily Motivation</h3>
                  <p className="text-muted-foreground text-sm italic">
                    "Success is the sum of small efforts, repeated day in and day out."
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Progress Card */}
        <motion.div variants={item}>
          <Card className="border-none shadow-lg shadow-black/5">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-bold text-lg">Today's Goal</h3>
                  <p className="text-sm text-muted-foreground">Keep up the streak!</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-primary">{profile?.todayProgress || 0}</span>
                  <span className="text-muted-foreground">/{profile?.dailyGoal || 5}</span>
                </div>
              </div>
              <Progress value={((profile?.todayProgress || 0) / (profile?.dailyGoal || 5)) * 100} className="h-3 rounded-full" />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground font-medium">
                <span>0 Questions</span>
                <span>Goal: {profile?.dailyGoal || 5}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions Grid */}
        <motion.div variants={item}>
          <h2 className="text-xl font-bold mb-4 px-1">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/ask">
              <div className="bg-white dark:bg-card p-5 rounded-3xl shadow-sm border border-border/50 hover:shadow-md hover:border-primary/50 transition-all duration-300 group cursor-pointer">
                <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Camera className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg">Ask Doubt</h3>
                <p className="text-xs text-muted-foreground mt-1">Snap & Solve instantly</p>
              </div>
            </Link>

            <Link href="/exam">
              <div className="bg-white dark:bg-card p-5 rounded-3xl shadow-sm border border-border/50 hover:shadow-md hover:border-secondary/50 transition-all duration-300 group cursor-pointer">
                <div className="bg-orange-100 dark:bg-orange-900/30 w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-bold text-lg">Exam Mode</h3>
                <p className="text-xs text-muted-foreground mt-1">Prepare by chapter</p>
              </div>
            </Link>

            <Link href="/history">
              <div className="bg-white dark:bg-card p-5 rounded-3xl shadow-sm border border-border/50 hover:shadow-md hover:border-purple-500/50 transition-all duration-300 group cursor-pointer">
                <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg">History</h3>
                <p className="text-xs text-muted-foreground mt-1">Past solutions</p>
              </div>
            </Link>

            <Link href="/profile">
              <div className="bg-white dark:bg-card p-5 rounded-3xl shadow-sm border border-border/50 hover:shadow-md hover:border-green-500/50 transition-all duration-300 group cursor-pointer">
                <div className="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <Trophy className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="font-bold text-lg">Leaderboard</h3>
                <p className="text-xs text-muted-foreground mt-1">Check your rank</p>
              </div>
            </Link>
          </div>
        </motion.div>
      </motion.div>

      <MobileNav />
    </div>
  );
}
