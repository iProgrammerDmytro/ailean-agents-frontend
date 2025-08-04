import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main className="max-w-lg mx-auto pt-10 space-y-6 text-center">
      <h1 className="text-3xl font-bold">Welcome to Ailean Agents</h1>
      <p>Browse our AI agents or create your own.</p>
      <Link
        to="/agents"
        className="bg-blue-600 text-white px-4 py-2 rounded inline-block"
      >
        View agents →
      </Link>
    </main>
  );
}
