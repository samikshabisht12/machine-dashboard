import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { SensorData } from "@/types/machine";

interface LiveChartProps {
  title: string;
  unit: string;
  color: string;
  threshold: number;
  currentValue: number;
  icon: React.ReactNode;
}

const LiveChart = React.memo(({ title, unit, color, threshold, currentValue, icon }: LiveChartProps) => {
  const [data, setData] = useState<SensorData[]>([]);

  // Simulate real-time data updates
  useEffect(() => {
    const generateInitialData = () => {
      const now = Date.now();
      return Array.from({ length: 20 }, (_, i) => ({
        timestamp: new Date(now - (19 - i) * 3000).toLocaleTimeString(),
        value: currentValue + (Math.random() - 0.5) * 10,
      }));
    };

    setData(generateInitialData());

    const interval = setInterval(() => {
      setData((prevData) => {
        const newData = [...prevData.slice(1), {
          timestamp: new Date().toLocaleTimeString(),
          value: currentValue + (Math.random() - 0.5) * 10,
        }];
        return newData;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentValue]);

  const isAboveThreshold = currentValue > threshold;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          <span className="flex items-center gap-2">
            {icon}
            {title}
          </span>
          <span className={isAboveThreshold ? "text-critical" : "text-muted-foreground"}>
            {currentValue} {unit}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              dataKey="timestamp"
              stroke="hsl(var(--muted-foreground))"
              fontSize={10}
              tickLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={10}
              tickLine={false}
              domain={[0, threshold * 1.5]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--popover))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <ReferenceLine
              y={threshold}
              stroke="hsl(var(--critical))"
              strokeDasharray="3 3"
              label={{ value: "Threshold", fill: "hsl(var(--critical))", fontSize: 10 }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
});

LiveChart.displayName = "LiveChart";

export default LiveChart;
