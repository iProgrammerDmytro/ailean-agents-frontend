import { useState } from "react";
import { Link } from "react-router-dom";

import AgentCard from "../components/AgentCard";
import ErrorBanner from "../components/ErrorBanner";
import Loader from "../components/Loader";
import { useAgents } from "../hooks/useAgents";
import { useDebounce } from "../hooks/useDebounce";
import type { Agent, AgentStatus, AgentType } from "../types/agent";

export default function AgentsPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<AgentType | "">("");
  const [status, setStatus] = useState<AgentStatus | "">("");
  const debouncedSearch = useDebounce(search, 300);

  const {
    data: agents,
    isLoading,
    error,
  } = useAgents({
    q: debouncedSearch || undefined,
    type: (type as AgentType) || undefined,
    status: (status as AgentStatus) || undefined,
  });

  if (isLoading) return <Loader />;
  if (error) return <ErrorBanner message="Failed to load agents." />;

  return (
    <main className="max-w-6xl mx-auto px-4 pt-10">
      {/* top bar */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold">Agents</h1>
        <Link
          to="/agents/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded whitespace-nowrap transition"
        >
          + New
        </Link>
      </header>

      {/* search & filters */}
      <div className="flex flex-wrap gap-4 mb-10">
        <input
          type="search"
          placeholder="Search…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value as AgentType | "")}
          className="border px-2 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All types</option>
          <option value="Sales">Sales</option>
          <option value="Support">Support</option>
          <option value="Marketing">Marketing</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as AgentStatus | "")}
          className="border px-2 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* agent grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {agents?.map((agent: Agent) => (
          <Link key={agent.id} to={`/agents/${agent.id}`} className="block">
            <AgentCard agent={agent} />
          </Link>
        ))}
      </div>
    </main>
  );
}
