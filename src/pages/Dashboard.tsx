import Sidebar from "@/components/Sidebar";
import MetricCard from "@/components/MetricCard";
import { Card } from "@/components/ui/card";
import { Shield, Activity, AlertTriangle, Wifi } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Dashboard = () => {
  const scanData = [
    { name: "Mon", scans: 45 },
    { name: "Tue", scans: 52 },
    { name: "Wed", scans: 38 },
    { name: "Thu", scans: 67 },
    { name: "Fri", scans: 73 },
    { name: "Sat", scans: 41 },
    { name: "Sun", scans: 35 },
  ];

  const vulnerabilityData = [
    { name: "Critical", count: 12 },
    { name: "High", count: 34 },
    { name: "Medium", count: 56 },
    { name: "Low", count: 89 },
  ];

  const alerts = [
    { id: 1, type: "critical", message: "SQL Injection detected on 192.168.1.45", time: "2 mins ago" },
    { id: 2, type: "warning", message: "Suspicious login attempt from unknown IP", time: "15 mins ago" },
    { id: 3, type: "info", message: "Scheduled scan completed successfully", time: "1 hour ago" },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Security Dashboard</h1>
          <p className="text-muted-foreground">Real-time threat monitoring and analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Vulnerabilities Detected"
            value="191"
            icon={Shield}
            trend="+12% from last week"
            variant="danger"
          />
          <MetricCard
            title="Active Threats"
            value="7"
            icon={AlertTriangle}
            trend="3 critical"
            variant="warning"
          />
          <MetricCard
            title="IDS Alerts"
            value="45"
            icon={Activity}
            trend="Last 24 hours"
            variant="default"
          />
          <MetricCard
            title="Scanning Status"
            value="Active"
            icon={Wifi}
            trend="5 scans running"
            variant="success"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 p-6 bg-card border-primary/20">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Scan Activity Timeline</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={scanData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }}
                />
                <Line type="monotone" dataKey="scans" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-card border-primary/20">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Recent Alerts</h3>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="p-3 rounded-lg bg-muted border border-border">
                  <div className="flex items-start gap-2">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${
                      alert.type === "critical" ? "bg-danger" : 
                      alert.type === "warning" ? "bg-warning" : "bg-info"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-card border-primary/20">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Vulnerability Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={vulnerabilityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "hsl(var(--card))", 
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px"
                }}
              />
              <Bar dataKey="count" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
