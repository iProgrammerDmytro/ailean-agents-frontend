import { useState } from "react";

import { useAskAgent } from "../hooks/useAskAgent";

export default function ChatBox({ agentId }: { agentId: string }) {
  const [messages, setMessages] = useState<
    { author: "user" | "bot"; text: string }[]
  >([]);
  const [input, setInput] = useState("");
  const { mutateAsync, isPending } = useAskAgent(agentId);

  const send = async () => {
    if (!input.trim()) return;
    const question = input.trim();
    setMessages((m) => [...m, { author: "user", text: question }]);
    setInput("");

    try {
      const answer = await mutateAsync(question);
      setMessages((m) => [...m, { author: "bot", text: answer }]);
    } catch {
      setMessages((m) => [
        ...m,
        { author: "bot", text: "Something went wrong 🤖" },
      ]);
    }
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-2">Hotel Q&A</h2>
      <div className="h-60 overflow-y-auto border rounded p-3 mb-3 space-y-2">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={
              m.author === "user"
                ? "text-right text-blue-800"
                : "text-left text-gray-800"
            }
          >
            {m.text}
          </div>
        ))}
        {isPending && (
          <div className="text-left italic text-gray-500 animate-pulse">
            Bot is typing…
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          className="flex-1 rounded border p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question…"
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button
          onClick={send}
          disabled={isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
        >
          Send
        </button>
      </div>
    </section>
  );
}
