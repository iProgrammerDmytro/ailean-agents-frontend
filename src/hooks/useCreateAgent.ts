import { useMutation } from "@tanstack/react-query";

import { createAgent } from "../api/agentService";
import { queryClient } from "../lib/queryClient";
import type { Agent } from "../types/agent";

export const useCreateAgent = () => {
  return useMutation({
    mutationFn: (data: Omit<Agent, "id">) => createAgent(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["agents"] }),
  });
};
