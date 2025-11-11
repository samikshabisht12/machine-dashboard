import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import MachineGrid from "@/components/dashboard/MachineGrid";
import MachineDetail from "@/components/dashboard/MachineDetail";
import { Machine } from "@/types/machine";

// Mock machine data
const mockMachines: Machine[] = [
  {
    id: "M001",
    name: "CNC Machine Alpha",
    status: "operational",
    temperature: 68,
    pressure: 45,
    vibration: 0.8,
    speed: 2400,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "M002",
    name: "Press Unit Beta",
    status: "warning",
    temperature: 82,
    pressure: 58,
    vibration: 1.2,
    speed: 1800,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "M003",
    name: "Conveyor Gamma",
    status: "operational",
    temperature: 55,
    pressure: 32,
    vibration: 0.5,
    speed: 3200,
    lastUpdated: new Date().toISOString(),
  },
  {
    id: "M004",
    name: "Lathe Delta",
    status: "critical",
    temperature: 95,
    pressure: 72,
    vibration: 2.1,
    speed: 1200,
    lastUpdated: new Date().toISOString(),
  },
];

const Dashboard = () => {
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);
  const navigate = useNavigate();

  // Check authentication
  const authToken = localStorage.getItem("authToken");
  if (!authToken) {
    navigate("/");
    return null;
  }

  return (
    <DashboardLayout>
      {!selectedMachine ? (
        <MachineGrid machines={mockMachines} onSelectMachine={setSelectedMachine} />
      ) : (
        <MachineDetail machine={selectedMachine} onBack={() => setSelectedMachine(null)} />
      )}
    </DashboardLayout>
  );
};

export default Dashboard;
