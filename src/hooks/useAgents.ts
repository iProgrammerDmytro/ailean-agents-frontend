import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getAgents } from "../api/agentService";
import type { Agent, AgentFilters } from "../types/agent";

export const useAgents = (params: AgentFilters = {}) =>
  useQuery<Agent[], Error>({
    queryKey: ["agents", params],
    queryFn: () => getAgents(params),
    placeholderData: keepPreviousData,
  });
