import clsx from "clsx";

import type { Agent } from "../types/agent";

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <div
      className={clsx(
        "rounded-lg border p-4 shadow-sm hover:shadow-md transition",
        agent.status === "Inactive" && "opacity-60",
      )}
    >
      <h3 className="text-lg font-semibold">{agent.name}</h3>
      <p className="text-sm text-gray-600">{agent.type}</p>
      <span
        className={clsx(
          "inline-block mt-2 px-2 py-1 text-xs rounded",
          agent.status === "Active"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700",
        )}
      >
        {agent.status}
      </span>
    </div>
  );
}
