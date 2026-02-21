import { useQuery } from "@tanstack/react-query";

export function useExamAnalysis() {
  return useQuery<{ suggestion: string }>({
    queryKey: ["/api/exam/analysis"],
  });
}
