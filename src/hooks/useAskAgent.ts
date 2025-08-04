import { useMutation } from "@tanstack/react-query";

import { askAgent } from "../api/agentService";

export const useAskAgent = (id: string) =>
  useMutation({
    mutationFn: (question: string) => askAgent(id, question),
  });
