export type MachineStatus = "operational" | "warning" | "critical" | "offline";

export interface Machine {
  id: string;
  name: string;
  status: MachineStatus;
  temperature: number;
  pressure: number;
  vibration: number;
  speed: number;
  lastUpdated: string;
}

export interface SensorData {
  timestamp: string;
  value: number;
}

export interface Alert {
  id: string;
  machineId: string;
  type: "anomaly" | "threshold" | "prediction";
  severity: "info" | "warning" | "critical";
  message: string;
  timestamp: string;
  acknowledged: boolean;
}
