import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, Image as ImageIcon, X, Send, Sparkles, Loader2 } from "lucide-react";
import { useAskQuestion } from "@/hooks/use-doubt";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function AskDoubt() {
  const [image, setImage] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [solution, setSolution] = useState<{ solution: string; formulas: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const { mutate: askDoubt, isPending } = useAskQuestion();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setSolution(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!image && !question) {
      toast({ title: "Empty", description: "Please add an image or text.", variant: "destructive" });
      return;
    }

    // Extract base64 part
    const base64Image = image ? image.split(',')[1] : undefined;

    askDoubt(
      { image: base64Image, text: question },
      {
        onSuccess: (data) => {
          setSolution(data);
        }
      }
    );
  };

  const handleClear = () => {
    setImage(null);
    setQuestion("");
    setSolution(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-muted/30 pb-24">
      <Header title="Ask Doubt" subtitle="Snap a photo or type your question" showBack />

      <div className="px-4 -mt-6 relative z-20">
        <Card className="border-none shadow-xl overflow-hidden mb-6">
          <CardContent className="p-0">
            {image ? (
              <div className="relative">
                <img src={image} alt="Preview" className="w-full h-auto max-h-[300px] object-contain bg-black/5" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full backdrop-blur-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-8 text-center bg-white dark:bg-card">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-2">How would you like to ask?</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Take a photo of your question or choose from gallery
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col gap-2 rounded-2xl border-2 hover:border-primary hover:bg-primary/5 transition-all"
                    onClick={() => cameraInputRef.current?.click()}
                  >
                    <Camera className="w-8 h-8 text-primary" />
                    <span>Camera</span>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-24 flex flex-col gap-2 rounded-2xl border-2 hover:border-secondary hover:bg-secondary/5 transition-all"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon className="w-8 h-8 text-secondary" />
                    <span>Gallery</span>
                  </Button>
                </div>

                {/* Hidden Inputs */}
                <input 
                  type="file" 
                  ref={cameraInputRef}
                  accept="image/*"
                  capture="environment" // Forces rear camera on mobile
                  className="hidden"
                  onChange={handleFileChange}
                />
                <input 
                  type="file" 
                  ref={fileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>
            )}

            <div className="p-4 bg-white dark:bg-card border-t border-border">
              <textarea 
                className="w-full bg-muted/50 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                placeholder="Type your question here (optional)..."
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
              
              <div className="flex gap-2 mt-4">
                <Button 
                  className="flex-1 rounded-xl h-12 text-base font-semibold bg-gradient-to-r from-primary to-blue-600 shadow-lg shadow-primary/25"
                  onClick={handleSubmit}
                  disabled={isPending || (!image && !question)}
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Get Solution
                    </>
                  )}
                </Button>
                {(image || question) && (
                  <Button variant="outline" className="h-12 w-12 rounded-xl p-0" onClick={handleClear}>
                    <X className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* AI Solution Area */}
        <AnimatePresence>
          {solution && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="border-none shadow-xl overflow-hidden bg-white dark:bg-card">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span className="font-bold">AI Solution</span>
                </div>
                <CardContent className="p-6 space-y-6">
                  <div className="prose dark:prose-invert max-w-none">
                    <div className="whitespace-pre-wrap font-medium text-foreground/90 leading-relaxed">
                      {solution.solution}
                    </div>
                  </div>

                  {solution.formulas && (
                    <div className="bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800">
                      <h4 className="text-sm font-bold text-yellow-800 dark:text-yellow-500 mb-2 uppercase tracking-wider">Formulas Used</h4>
                      <p className="text-sm font-mono text-yellow-900 dark:text-yellow-200">{solution.formulas}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
                      Simplify Explain
                    </Button>
                    <Button variant="outline" className="rounded-xl border-primary/20 text-primary hover:bg-primary/5">
                      Related Questions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MobileNav />
    </div>
  );
}
