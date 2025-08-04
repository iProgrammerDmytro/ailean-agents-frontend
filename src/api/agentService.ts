import axios from "axios";

import type { Agent, AgentFilters } from "../types/agent";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const getAgents = async (
  params: AgentFilters = {},
): Promise<Agent[]> => {
  const { data } = await api.get<Agent[]>("/agents", { params });

  return data;
};

export const getAgent = async (id: string): Promise<Agent> => {
  const { data } = await api.get<Agent>(`/agents/${id}`);

  return data;
};

export const createAgent = async (payload: Omit<Agent, "id">) => {
  const { data } = await api.post<Agent>("/agents", payload);

  return data;
};

export const askAgent = async (id: string, question: string) => {
  const { data } = await api.post<{ answer: string }>(`/agents/${id}/ask`, {
    question,
  });

  return data.answer;
};
