import { useQuery } from "@tanstack/react-query";

import { getAgent } from "../api/agentService";

export const useAgent = (id: string) =>
  useQuery({
    queryKey: ["agent", id],
    queryFn: () => getAgent(id),
    enabled: !!id,
  });
