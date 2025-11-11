import { Machine } from "@/types/machine";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Gauge, Thermometer, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface MachineCardProps {
  machine: Machine;
  onClick: () => void;
}

const MachineCard = ({ machine, onClick }: MachineCardProps) => {
  const getStatusColor = (status: Machine["status"]) => {
    switch (status) {
      case "operational":
        return "bg-success/20 text-success border-success/50";
      case "warning":
        return "bg-warning/20 text-warning border-warning/50";
      case "critical":
        return "bg-critical/20 text-critical border-critical/50";
      case "offline":
        return "bg-muted text-muted-foreground border-border";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getStatusDot = (status: Machine["status"]) => {
    const baseClasses = "h-2 w-2 rounded-full";
    switch (status) {
      case "operational":
        return cn(baseClasses, "bg-success animate-pulse-status");
      case "warning":
        return cn(baseClasses, "bg-warning animate-pulse-status");
      case "critical":
        return cn(baseClasses, "bg-critical animate-pulse-status");
      default:
        return cn(baseClasses, "bg-muted");
    }
  };

  return (
    <Card
      className="cursor-pointer transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/20"
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold">{machine.name}</CardTitle>
            <p className="text-xs text-muted-foreground">{machine.id}</p>
          </div>
          <div className={cn("h-8 w-8 rounded-full flex items-center justify-center", getStatusDot(machine.status))}>
            <Activity className="h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <Badge variant="outline" className={getStatusColor(machine.status)}>
          {machine.status.toUpperCase()}
        </Badge>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2 bg-muted/50 rounded p-2">
            <Thermometer className="h-3 w-3 text-chart-temp" />
            <span className="text-muted-foreground">Temp:</span>
            <span className="font-semibold text-foreground">{machine.temperature}°C</span>
          </div>
          <div className="flex items-center gap-2 bg-muted/50 rounded p-2">
            <Gauge className="h-3 w-3 text-chart-pressure" />
            <span className="text-muted-foreground">Press:</span>
            <span className="font-semibold text-foreground">{machine.pressure} PSI</span>
          </div>
          <div className="flex items-center gap-2 bg-muted/50 rounded p-2">
            <Activity className="h-3 w-3 text-chart-vibration" />
            <span className="text-muted-foreground">Vib:</span>
            <span className="font-semibold text-foreground">{machine.vibration} g</span>
          </div>
          <div className="flex items-center gap-2 bg-muted/50 rounded p-2">
            <Zap className="h-3 w-3 text-chart-speed" />
            <span className="text-muted-foreground">Speed:</span>
            <span className="font-semibold text-foreground">{machine.speed} RPM</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MachineCard;
