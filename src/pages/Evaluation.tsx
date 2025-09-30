import Sidebar from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Ban, Bell, Wrench, AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const Evaluation = () => {
  const metrics = [
    { name: "Accuracy", value: 94.2, color: "bg-primary" },
    { name: "Precision", value: 91.8, color: "bg-secondary" },
    { name: "Recall", value: 89.5, color: "bg-info" },
    { name: "F1 Score", value: 90.6, color: "bg-success" },
  ];

  const actions = [
    { icon: Ban, label: "Block IP Address", description: "Immediately block suspicious IP", variant: "danger" },
    { icon: Wrench, label: "Patch System", description: "Apply security patches automatically", variant: "warning" },
    { icon: Bell, label: "Alert Administrator", description: "Send urgent notification", variant: "info" },
    { icon: Shield, label: "Enable Firewall Rule", description: "Activate protection measure", variant: "success" },
  ];

  const recentActions = [
    { id: 1, action: "Blocked IP 192.168.1.45", status: "completed", time: "2 mins ago" },
    { id: 2, action: "Applied security patch", status: "completed", time: "15 mins ago" },
    { id: 3, action: "Alert sent to admin", status: "completed", time: "1 hour ago" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">System Evaluation</h1>
          <p className="text-muted-foreground">Performance metrics and reactive actions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 bg-card border-primary/20">
            <h2 className="text-xl font-semibold mb-6 text-foreground">Detection Performance</h2>
            <div className="space-y-6">
              {metrics.map((metric) => (
                <div key={metric.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground">{metric.name}</span>
                    <span className="text-sm font-semibold text-foreground">{metric.value}%</span>
                  </div>
                  <Progress value={metric.value} className="h-2" />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 bg-card border-primary/20">
            <h2 className="text-xl font-semibold mb-6 text-foreground">System Health</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border">
                <span className="text-sm text-foreground">Scanner Status</span>
                <Badge className="bg-success/20 text-success border-success/30">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border">
                <span className="text-sm text-foreground">AI Model</span>
                <Badge className="bg-success/20 text-success border-success/30">Online</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border">
                <span className="text-sm text-foreground">Database</span>
                <Badge className="bg-success/20 text-success border-success/30">Connected</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border">
                <span className="text-sm text-foreground">Threat Feed</span>
                <Badge className="bg-warning/20 text-warning border-warning/30">Updating</Badge>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-card border-primary/20 mb-8">
          <h2 className="text-xl font-semibold mb-6 text-foreground">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {actions.map((action) => {
              const variantColors = {
                danger: "border-danger/30 hover:bg-danger/10",
                warning: "border-warning/30 hover:bg-warning/10",
                info: "border-info/30 hover:bg-info/10",
                success: "border-success/30 hover:bg-success/10",
              };
              
              return (
                <Button
                  key={action.label}
                  variant="outline"
                  className={`h-auto flex flex-col items-start gap-2 p-4 ${
                    variantColors[action.variant as keyof typeof variantColors]
                  }`}
                >
                  <action.icon className="w-5 h-5" />
                  <div className="text-left">
                    <p className="font-semibold text-sm">{action.label}</p>
                    <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                  </div>
                </Button>
              );
            })}
          </div>
        </Card>

        <Card className="p-6 bg-card border-primary/20">
          <h2 className="text-xl font-semibold mb-6 text-foreground">Recent Actions</h2>
          <div className="space-y-3">
            {recentActions.map((action) => (
              <div key={action.id} className="flex items-center justify-between p-4 bg-muted rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-primary" />
                  <span className="text-sm text-foreground">{action.action}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{action.time}</span>
                  <Badge className="bg-success/20 text-success border-success/30">
                    {action.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Evaluation;
