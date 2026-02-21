import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertMockTestRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useSubjects(classNum: number) {
  return useQuery({
    queryKey: [api.exam.subjects.path, classNum],
    queryFn: async () => {
      const url = buildUrl(api.exam.subjects.path, { class: classNum });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch subjects");
      return api.exam.subjects.responses[200].parse(await res.json());
    },
    enabled: !!classNum,
  });
}

export function useChapters(subjectId: number) {
  return useQuery({
    queryKey: [api.exam.chapters.path, subjectId],
    queryFn: async () => {
      const url = buildUrl(api.exam.chapters.path, { subjectId });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch chapters");
      return api.exam.chapters.responses[200].parse(await res.json());
    },
    enabled: !!subjectId,
  });
}

export function useChapterDetails(id: number) {
  return useQuery({
    queryKey: [api.exam.chapterDetails.path, id],
    queryFn: async () => {
      const url = buildUrl(api.exam.chapterDetails.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch chapter details");
      return api.exam.chapterDetails.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useSubmitMockTest() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertMockTestRequest) => {
      const res = await fetch(api.exam.submitMockTest.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to submit test");
      return api.exam.submitMockTest.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.profile.get.path] });
      toast({
        title: "Test Submitted!",
        description: "Your results have been saved.",
      });
    },
  });
}
