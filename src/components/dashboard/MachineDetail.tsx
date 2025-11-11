import { Machine } from "@/types/machine";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Activity, Gauge, Thermometer, Zap } from "lucide-react";
import LiveChart from "./LiveChart";
import ControlPanel from "./ControlPanel";
import { cn } from "@/lib/utils";

interface MachineDetailProps {
  machine: Machine;
  onBack: () => void;
}

const MachineDetail = ({ machine, onBack }: MachineDetailProps) => {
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
    const baseClasses = "h-3 w-3 rounded-full";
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
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-foreground">{machine.name}</h2>
              <div className={getStatusDot(machine.status)} />
            </div>
            <p className="text-muted-foreground mt-1">Machine ID: {machine.id}</p>
          </div>
        </div>
        <Badge variant="outline" className={cn("text-sm px-4 py-2", getStatusColor(machine.status))}>
          {machine.status.toUpperCase()}
        </Badge>
      </div>

      {/* Current Readings */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Thermometer className="h-4 w-4 text-chart-temp" />
              Temperature
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{machine.temperature}°C</div>
            <p className="text-xs text-muted-foreground mt-1">Threshold: 80°C</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Gauge className="h-4 w-4 text-chart-pressure" />
              Pressure
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{machine.pressure} PSI</div>
            <p className="text-xs text-muted-foreground mt-1">Threshold: 65 PSI</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Activity className="h-4 w-4 text-chart-vibration" />
              Vibration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{machine.vibration} g</div>
            <p className="text-xs text-muted-foreground mt-1">Threshold: 1.5 g</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="h-4 w-4 text-chart-speed" />
              Motor Speed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">{machine.speed} RPM</div>
            <p className="text-xs text-muted-foreground mt-1">Nominal: 2500 RPM</p>
          </CardContent>
        </Card>
      </div>

      {/* Live Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <LiveChart
          title="Temperature"
          unit="°C"
          color="hsl(var(--chart-temp))"
          threshold={80}
          currentValue={machine.temperature}
          icon={<Thermometer className="h-4 w-4" />}
        />
        <LiveChart
          title="Pressure"
          unit="PSI"
          color="hsl(var(--chart-pressure))"
          threshold={65}
          currentValue={machine.pressure}
          icon={<Gauge className="h-4 w-4" />}
        />
        <LiveChart
          title="Vibration"
          unit="g"
          color="hsl(var(--chart-vibration))"
          threshold={1.5}
          currentValue={machine.vibration}
          icon={<Activity className="h-4 w-4" />}
        />
        <LiveChart
          title="Motor Speed"
          unit="RPM"
          color="hsl(var(--chart-speed))"
          threshold={3000}
          currentValue={machine.speed}
          icon={<Zap className="h-4 w-4" />}
        />
      </div>

      {/* Control Panel */}
      <ControlPanel machineId={machine.id} />
    </div>
  );
};

export default MachineDetail;
