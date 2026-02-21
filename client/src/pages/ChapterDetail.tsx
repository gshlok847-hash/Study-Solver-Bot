import { useRoute } from "wouter";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useChapterDetails } from "@/hooks/use-exam";
import { BookOpen, HelpCircle, FileQuestion, Timer, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function ChapterDetail() {
  const [match, params] = useRoute("/exam/chapter/:id");
  const chapterId = params ? parseInt(params.id) : 0;
  const { data: chapter, isLoading } = useChapterDetails(chapterId);

  if (isLoading) return <div className="min-h-screen bg-muted/30 p-8 flex items-center justify-center">Loading...</div>;
  if (!chapter) return <div className="min-h-screen bg-muted/30 p-8 flex items-center justify-center">Chapter not found</div>;

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <Header title={chapter.title} subtitle="Study Materials & Tests" showBack />

      <div className="px-4 -mt-6 relative z-20">
        <Tabs defaultValue="notes" className="w-full">
          <TabsList className="grid w-full grid-cols-2 h-14 bg-white/50 backdrop-blur dark:bg-card p-1 rounded-2xl mb-6 shadow-sm">
            <TabsTrigger value="notes" className="rounded-xl h-full font-medium">Study Material</TabsTrigger>
            <TabsTrigger value="practice" className="rounded-xl h-full font-medium">Practice</TabsTrigger>
          </TabsList>

          <TabsContent value="notes" className="space-y-4">
            <Card className="border-none shadow-sm">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">Important Formulas</h3>
                  <p className="text-sm text-muted-foreground">Key equations to remember</p>
                </div>
                <ChevronRight className="text-muted-foreground w-5 h-5" />
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 bg-purple-100 rounded-xl text-purple-600">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">Short Answers</h3>
                  <p className="text-sm text-muted-foreground">2-3 mark questions</p>
                </div>
                <ChevronRight className="text-muted-foreground w-5 h-5" />
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 bg-orange-100 rounded-xl text-orange-600">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">Long Answers</h3>
                  <p className="text-sm text-muted-foreground">5 mark detailed answers</p>
                </div>
                <ChevronRight className="text-muted-foreground w-5 h-5" />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="practice" className="space-y-4">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-lg shadow-indigo-500/25">
              <div className="flex items-center gap-3 mb-4">
                <Timer className="w-8 h-8 opacity-80" />
                <h3 className="text-xl font-bold">Mini Mock Test</h3>
              </div>
              <p className="text-white/80 mb-6">Take a 20 minute test to check your understanding of {chapter.title}.</p>
              <Button className="w-full bg-white text-indigo-600 hover:bg-white/90 font-bold rounded-xl h-12 shadow-none border-none">
                Start Test
              </Button>
            </div>

            <h3 className="font-bold text-lg mt-6 mb-3 px-1">Practice Questions</h3>
            <Card className="border-none shadow-sm">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="p-3 bg-green-100 rounded-xl text-green-600">
                  <FileQuestion className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">MCQ Quiz</h3>
                  <p className="text-sm text-muted-foreground">Multiple choice questions</p>
                </div>
                <ChevronRight className="text-muted-foreground w-5 h-5" />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      
      <div className="px-4 mt-8">
        <h3 className="font-bold text-lg mb-2">Formulas Preview</h3>
        <div className="bg-white dark:bg-card p-4 rounded-xl shadow-sm border border-border text-sm leading-relaxed whitespace-pre-wrap">
          {chapter.importantFormulas || "No formulas added yet."}
        </div>
      </div>

      <MobileNav />
    </div>
  );
}

// Helper icon
function FileText(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
      <line x1="10" x2="8" y1="9" y2="9" />
    </svg>
  );
}
