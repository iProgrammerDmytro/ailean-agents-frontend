import { Link, useParams } from "react-router-dom";

import ChatBox from "../components/ChatBox";
import ErrorBanner from "../components/ErrorBanner";
import Loader from "../components/Loader";
import { useAgent } from "../hooks/useAgent";

export default function AgentDetailsPage() {
  const { id = "" } = useParams();
  const { data: agent, isLoading, error } = useAgent(id);

  if (isLoading) return <Loader />;
  if (error || !agent) return <ErrorBanner message="Agent not found." />;

  return (
    <main className="max-w-3xl mx-auto px-4 pt-12 space-y-10">
      <Link to="/agents" className="text-blue-600 hover:underline inline-block">
        ← Back
      </Link>

      <section className="border rounded p-6 shadow-sm space-y-4">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold">{agent.name}</h1>
          <p className="text-gray-500">
            {agent.type} •{" "}
            <span
              className={
                agent.status === "Active" ? "text-green-700" : "text-red-700"
              }
            >
              {agent.status}
            </span>
          </p>
        </header>

        {agent.description && (
          <p className="prose max-w-none">{agent.description}</p>
        )}
      </section>

      {/* Only render chat for the Hotel Q&A Bot */}
      {agent.name.toLowerCase().includes("hotel") && (
        <ChatBox agentId={agent.id} />
      )}
    </main>
  );
}
