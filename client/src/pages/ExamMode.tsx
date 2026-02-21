import { useState } from "react";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useSubjects, useChapters } from "@/hooks/use-exam";
import { ChevronRight, Book, Atom, Calculator, FlaskConical, Languages } from "lucide-react";
import { Link } from "wouter";

const CLASS_OPTIONS = [8, 9, 10, 11, 12];

const SUBJECT_ICONS: Record<string, any> = {
  "Physics": Atom,
  "Chemistry": FlaskConical,
  "Maths": Calculator,
  "Biology": FlaskConical, // Reuse flask for bio or add DNA icon if available
  "English": Languages,
  "default": Book
};

export default function ExamMode() {
  const [selectedClass, setSelectedClass] = useState(10);
  const { data: subjects, isLoading: subjectsLoading } = useSubjects(selectedClass);

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <Header title="Exam Mode" subtitle="Select your class to start" showBack />

      <div className="px-4 -mt-6 relative z-20">
        {/* Class Selector */}
        <div className="bg-white dark:bg-card p-2 rounded-2xl shadow-sm border border-border/50 mb-6 flex justify-between overflow-x-auto hide-scrollbar">
          {CLASS_OPTIONS.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`
                w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg transition-all duration-300 flex-shrink-0 mx-1
                ${selectedClass === cls 
                  ? "bg-primary text-white shadow-lg shadow-primary/30 scale-105" 
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
                }
              `}
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Subjects Grid */}
        <h2 className="text-xl font-bold mb-4 px-1">Subjects</h2>
        {subjectsLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {subjects?.map((subject) => {
              const Icon = SUBJECT_ICONS[subject.name] || SUBJECT_ICONS.default;
              return (
                <Link key={subject.id} href={`/exam/subject/${subject.id}`}>
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white dark:bg-card p-5 rounded-3xl shadow-sm border border-border/50 hover:shadow-md transition-all duration-300 group cursor-pointer h-full flex flex-col"
                  >
                    <div className="bg-gradient-to-br from-primary/10 to-primary/5 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg mt-auto">{subject.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">View Chapters</p>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <MobileNav />
    </div>
  );
}
