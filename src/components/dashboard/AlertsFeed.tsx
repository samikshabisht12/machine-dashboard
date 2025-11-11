import { useEffect, useState } from "react";
import { Alert } from "@/types/machine";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const mockAlerts: Alert[] = [
  {
    id: "A001",
    machineId: "M004",
    type: "threshold",
    severity: "critical",
    message: "Temperature exceeded 95°C - immediate attention required",
    timestamp: new Date(Date.now() - 120000).toISOString(),
    acknowledged: false,
  },
  {
    id: "A002",
    machineId: "M002",
    type: "anomaly",
    severity: "warning",
    message: "Vibration pattern anomaly detected",
    timestamp: new Date(Date.now() - 300000).toISOString(),
    acknowledged: false,
  },
  {
    id: "A003",
    machineId: "M004",
    type: "prediction",
    severity: "warning",
    message: "Predictive maintenance: bearing replacement recommended within 48 hours",
    timestamp: new Date(Date.now() - 600000).toISOString(),
    acknowledged: true,
  },
  {
    id: "A004",
    machineId: "M001",
    type: "threshold",
    severity: "info",
    message: "Operating within normal parameters",
    timestamp: new Date(Date.now() - 900000).toISOString(),
    acknowledged: true,
  },
];

const AlertsFeed = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  useEffect(() => {
    // Simulate new alerts
    const interval = setInterval(() => {
      const newAlert: Alert = {
        id: `A${Math.random().toString(36).substr(2, 9)}`,
        machineId: `M00${Math.floor(Math.random() * 4) + 1}`,
        type: ["anomaly", "threshold", "prediction"][Math.floor(Math.random() * 3)] as Alert["type"],
        severity: ["info", "warning", "critical"][Math.floor(Math.random() * 3)] as Alert["severity"],
        message: "System update: monitoring continues",
        timestamp: new Date().toISOString(),
        acknowledged: false,
      };
      
      setAlerts((prev) => [newAlert, ...prev].slice(0, 10));
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return "bg-critical/20 text-critical border-critical/50";
      case "warning":
        return "bg-warning/20 text-warning border-warning/50";
      case "info":
        return "bg-primary/20 text-primary border-primary/50";
    }
  };

  const getSeverityIcon = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return <AlertCircle className="h-4 w-4" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4" />;
      case "info":
        return <Info className="h-4 w-4" />;
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-3 mt-4 max-h-[600px] overflow-y-auto">
      {alerts.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">No alerts to display</p>
      ) : (
        alerts.map((alert) => (
          <Card
            key={alert.id}
            className={cn(
              "transition-all animate-slide-up",
              alert.acknowledged ? "opacity-60" : ""
            )}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={cn("mt-0.5", getSeverityColor(alert.severity))}>
                  {getSeverityIcon(alert.severity)}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium text-foreground">{alert.message}</p>
                    {!alert.acknowledged && (
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse-status" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="outline" className={cn("text-xs", getSeverityColor(alert.severity))}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Machine: {alert.machineId}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">
                      {formatTime(alert.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
};

export default AlertsFeed;
