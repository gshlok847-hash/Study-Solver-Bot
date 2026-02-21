import { useRoute } from "wouter";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Card, CardContent } from "@/components/ui/card";
import { useChapters } from "@/hooks/use-exam";
import { ChevronRight, FileText, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function SubjectChapters() {
  const [match, params] = useRoute("/exam/subject/:id");
  const subjectId = params ? parseInt(params.id) : 0;
  const { data: chapters, isLoading } = useChapters(subjectId);

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <Header title="Chapters" subtitle="Select a chapter to study" showBack />

      <div className="px-4 -mt-6 relative z-20 space-y-4">
        {isLoading ? (
          [1, 2, 3].map(i => <div key={i} className="h-20 bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />)
        ) : (
          chapters?.map((chapter, index) => (
            <Link key={chapter.id} href={`/exam/chapter/${chapter.id}`}>
              <Card className="border-none shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer group overflow-hidden">
                <CardContent className="p-0 flex items-stretch">
                  <div className="w-16 bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center font-display font-bold text-2xl text-blue-300 dark:text-blue-700/50">
                    {index + 1}
                  </div>
                  <div className="flex-1 p-5 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-base mb-1">{chapter.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> Notes</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Quiz</span>
                      </div>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>

      <MobileNav />
    </div>
  );
}
