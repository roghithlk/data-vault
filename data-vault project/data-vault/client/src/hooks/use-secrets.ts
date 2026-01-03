import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertSecret } from "@shared/schema";

export function useSecrets() {
  return useQuery({
    queryKey: [api.secrets.list.path],
    queryFn: async () => {
      const res = await fetch(api.secrets.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch secrets");
      return api.secrets.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSecret() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSecret) => {
      // Validate with shared schema before sending if needed, 
      // though backend validates too. Here we assume data is already 
      // encrypted by the UI component before reaching this hook
      const res = await fetch(api.secrets.create.path, {
        method: api.secrets.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        throw new Error("Failed to create secret");
      }
      
      return api.secrets.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.secrets.list.path] });
    },
  });
}

export function useDeleteSecret() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.secrets.delete.path, { id });
      const res = await fetch(url, {
        method: api.secrets.delete.method,
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 404) throw new Error("Secret not found");
        throw new Error("Failed to delete secret");
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.secrets.list.path] });
    },
  });
}
