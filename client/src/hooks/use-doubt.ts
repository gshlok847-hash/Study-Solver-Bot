import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertDoubtRequest } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useDoubtHistory() {
  return useQuery({
    queryKey: [api.doubt.history.path],
    queryFn: async () => {
      const res = await fetch(api.doubt.history.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.doubt.history.responses[200].parse(await res.json());
    },
  });
}

export function useAskQuestion() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: { image?: string; text?: string; simpleLanguage?: boolean }) => {
      const res = await fetch(api.doubt.ask.path, {
        method: api.doubt.ask.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to get solution");
      }
      
      return api.doubt.ask.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.doubt.history.path] });
      queryClient.invalidateQueries({ queryKey: [api.profile.get.path] }); // Update stats
      toast({
        title: "Solution Ready!",
        description: "AI has analyzed your doubt.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}

export function useDeleteDoubt() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.doubt.deleteHistory.path, { id });
      const res = await fetch(url, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed to delete");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.doubt.history.path] });
      toast({ title: "Deleted", description: "Question removed from history." });
    },
  });
}
