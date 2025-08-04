import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";

import AppLayout from "./components/AppLayout";
import { queryClient } from "./lib/queryClient";
import AddAgentPage from "./pages/AddAgentPage";
import AgentDetailsPage from "./pages/AgentDetailsPage";
import AgentsPage from "./pages/AgentsPage";
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="agents">
              <Route index element={<AgentsPage />} />
              <Route path="new" element={<AddAgentPage />} />
              <Route path=":id" element={<AgentDetailsPage />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
