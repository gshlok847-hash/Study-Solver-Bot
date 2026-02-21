import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { useProfile, useLeaderboard } from "@/hooks/use-profile";
import { Trophy, Flame, Target, Settings, Moon, Volume2, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Profile() {
  const { user, logout } = useAuth();
  const { data: profile } = useProfile();
  const { data: leaderboard } = useLeaderboard();

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <div className="bg-white dark:bg-card pb-8 pt-12 px-6 rounded-b-[2rem] shadow-sm">
        <div className="flex items-center gap-4 mb-6">
          <Avatar className="w-20 h-20 border-4 border-primary/10">
            <AvatarImage src={user?.profileImageUrl || ""} />
            <AvatarFallback className="text-2xl font-bold bg-primary/10 text-primary">
              {user?.firstName?.[0] || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold font-display">{user?.firstName} {user?.lastName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                {profile?.badge || "Beginner"}
              </span>
              <span className="text-muted-foreground text-sm">Class 10</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-muted/50 rounded-2xl">
            <div className="flex items-center justify-center gap-1 text-orange-500 mb-1">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div className="font-bold text-xl">{profile?.streak || 0}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wide">Streak</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-2xl">
            <div className="flex items-center justify-center gap-1 text-blue-500 mb-1">
              <Target className="w-5 h-5" />
            </div>
            <div className="font-bold text-xl">{profile?.totalQuestionsSolved || 0}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wide">Solved</div>
          </div>
          <div className="text-center p-3 bg-muted/50 rounded-2xl">
            <div className="flex items-center justify-center gap-1 text-purple-500 mb-1">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="font-bold text-xl">{profile?.totalMockTestsGiven || 0}</div>
            <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wide">Tests</div>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        <section>
          <h3 className="font-bold text-lg mb-3 px-1">Leaderboard</h3>
          <Card className="border-none shadow-sm overflow-hidden">
            <CardContent className="p-0">
              {leaderboard?.slice(0, 3).map((entry, i) => (
                <div key={entry.userId} className="flex items-center gap-4 p-4 border-b border-border/50 last:border-0">
                  <div className="w-8 font-bold text-muted-foreground text-center">#{i + 1}</div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-muted text-muted-foreground text-xs">
                      {entry.name[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm">{entry.name}</h4>
                    <p className="text-xs text-muted-foreground">{entry.badge}</p>
                  </div>
                  <div className="font-bold text-primary">{entry.score} pts</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <section>
          <h3 className="font-bold text-lg mb-3 px-1">Settings</h3>
          <div className="space-y-3">
            <div className="bg-white dark:bg-card p-4 rounded-xl flex items-center justify-between shadow-sm border border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </div>
                <span className="font-medium">Dark Mode</span>
              </div>
              <Switch />
            </div>
            <div className="bg-white dark:bg-card p-4 rounded-xl flex items-center justify-between shadow-sm border border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <Volume2 className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                </div>
                <span className="font-medium">Sound Effects</span>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Button 
              variant="destructive" 
              className="w-full h-12 rounded-xl mt-4 font-semibold"
              onClick={() => logout()}
            >
              <LogOut className="w-5 h-5 mr-2" />
              Log Out
            </Button>
          </div>
        </section>
      </div>

      <MobileNav />
    </div>
  );
}
