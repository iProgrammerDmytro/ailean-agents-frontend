import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { useCreateAgent } from "../hooks/useCreateAgent";
import type { Agent, AgentStatus, AgentType } from "../types/agent";

type FormData = Omit<Agent, "id">;
const TYPES: AgentType[] = ["Sales", "Support", "Marketing"];
const STATUSES: AgentStatus[] = ["Active", "Inactive"];

export default function AddAgentPage() {
  const { register, handleSubmit, formState } = useForm<FormData>({
    defaultValues: { status: "Active", type: "Sales" },
  });
  const { mutateAsync, isPending } = useCreateAgent();
  const navigate = useNavigate();

  const onSubmit = async (values: FormData) => {
    await mutateAsync(values);
    navigate("/agents");
  };

  return (
    <main className="max-w-md mx-auto pt-10">
      <Link to="/agents" className="text-blue-600 hover:underline inline-block">
        ← Back
      </Link>

      <h1 className="text-2xl font-bold mb-6">Add new agent</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            className="w-full rounded border p-2"
            {...register("name", { required: true })}
          />
          {formState.errors.name && (
            <span className="text-sm text-red-600">Required</span>
          )}
        </div>

        <div>
          <label className="block mb-1 font-medium">Type</label>
          <select
            className="w-full rounded border p-2"
            {...register("type", { required: true })}
          >
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Status</label>
          <select
            className="w-full rounded border p-2"
            {...register("status", { required: true })}
          >
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            className="w-full rounded border p-2"
            rows={3}
            {...register("description")}
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
        >
          {isPending ? "Saving…" : "Create"}
        </button>
      </form>
    </main>
  );
}
