"use client"

import ClientDashboard from "../components/pages/ClientDashboard";
import AgentDashboard from "../components/pages/AgentDashboard";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return <div>Cargando...</div>;

  return (
    <div>
      {user.role === "client" && <ClientDashboard />}
      {user.role === "agent" && <AgentDashboard />}
    </div>
  );
}
