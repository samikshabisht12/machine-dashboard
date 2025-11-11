import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Square, Settings, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ControlPanelProps {
  machineId: string;
}

const ControlPanel = ({ machineId }: ControlPanelProps) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [pendingAction, setPendingAction] = useState<"start" | "stop" | null>(null);
  const userRole = localStorage.getItem("userRole") || "operator";
  const canControl = userRole === "admin" || userRole === "supervisor";

  const handleControl = (action: "start" | "stop") => {
    if (!canControl) {
      toast.error("Insufficient permissions", {
        description: "Only supervisors and admins can control machines",
      });
      return;
    }

    setPendingAction(action);
    setShowConfirmDialog(true);
  };

  const confirmAction = () => {
    // Simulate API call
    toast.success(`Machine ${pendingAction === "start" ? "started" : "stopped"}`, {
      description: `Machine ${machineId} is now ${pendingAction === "start" ? "running" : "stopped"}`,
    });
    setShowConfirmDialog(false);
    setPendingAction(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Machine Controls
          </CardTitle>
          <CardDescription>
            {canControl
              ? "Remotely control machine operations"
              : "View-only access - contact supervisor for control permissions"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="default"
              size="lg"
              className="h-20 flex flex-col gap-2"
              disabled={!canControl}
              onClick={() => handleControl("start")}
            >
              <Play className="h-6 w-6" />
              Start Machine
            </Button>

            <Button
              variant="destructive"
              size="lg"
              className="h-20 flex flex-col gap-2"
              disabled={!canControl}
              onClick={() => handleControl("stop")}
            >
              <Square className="h-6 w-6" />
              Stop Machine
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="h-20 flex flex-col gap-2 border-warning text-warning hover:bg-warning/10"
              disabled={!canControl}
            >
              <AlertTriangle className="h-6 w-6" />
              Emergency Stop
            </Button>
          </div>

          {!canControl && (
            <div className="mt-4 p-3 bg-muted/50 rounded-lg border border-border">
              <p className="text-sm text-muted-foreground text-center">
                Your current role: <span className="font-semibold capitalize">{userRole}</span>
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Action</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to {pendingAction} machine {machineId}? This action will be
              logged and may affect production.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPendingAction(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmAction}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ControlPanel;
