import { Machine } from "@/types/machine";
import MachineCard from "./MachineCard";

interface MachineGridProps {
  machines: Machine[];
  onSelectMachine: (machine: Machine) => void;
}

const MachineGrid = ({ machines, onSelectMachine }: MachineGridProps) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Equipment Overview</h2>
          <p className="text-muted-foreground mt-1">
            Monitoring {machines.length} machines in real-time
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {machines.map((machine) => (
          <MachineCard
            key={machine.id}
            machine={machine}
            onClick={() => onSelectMachine(machine)}
          />
        ))}
      </div>
    </div>
  );
};

export default MachineGrid;
