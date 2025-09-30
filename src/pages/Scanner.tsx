import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, CheckCircle, XCircle } from "lucide-react";

const Scanner = () => {
  const [target, setTarget] = useState("");
  const [selectedTool, setSelectedTool] = useState("");

  const recentScans = [
    { id: 1, target: "192.168.1.100", tool: "Nmap", status: "completed", findings: 12, time: "2 mins ago" },
    { id: 2, target: "example.com", tool: "Nikto", status: "running", findings: 0, time: "5 mins ago" },
    { id: 3, target: "10.0.0.45", tool: "OpenVAS", status: "completed", findings: 8, time: "15 mins ago" },
    { id: 4, target: "test.local", tool: "Nuclei", status: "failed", findings: 0, time: "1 hour ago" },
  ];

  const handleScan = () => {
    console.log("Starting scan:", { target, selectedTool });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-success" />;
      case "running":
        return <Clock className="w-4 h-4 text-warning" />;
      case "failed":
        return <XCircle className="w-4 h-4 text-danger" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      completed: "bg-success/20 text-success border-success/30",
      running: "bg-warning/20 text-warning border-warning/30",
      failed: "bg-danger/20 text-danger border-danger/30",
    };
    return variants[status as keyof typeof variants] || "";
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Security Scanner</h1>
          <p className="text-muted-foreground">Configure and launch vulnerability scans</p>
        </div>

        <Card className="p-6 bg-card border-primary/20 mb-8">
          <h2 className="text-xl font-semibold mb-6 text-foreground">Configure New Scan</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <Label htmlFor="target" className="text-foreground">Target (Domain/IP)</Label>
              <Input
                id="target"
                placeholder="192.168.1.1 or example.com"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="mt-2 bg-muted border-primary/20 focus:border-primary"
              />
            </div>
            
            <div>
              <Label htmlFor="tool" className="text-foreground">Scanning Tool</Label>
              <Select value={selectedTool} onValueChange={setSelectedTool}>
                <SelectTrigger className="mt-2 bg-muted border-primary/20">
                  <SelectValue placeholder="Select a tool" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nmap">Nmap - Port Scanner</SelectItem>
                  <SelectItem value="openvas">OpenVAS - Vulnerability Scanner</SelectItem>
                  <SelectItem value="nessus">Nessus - Security Scanner</SelectItem>
                  <SelectItem value="nikto">Nikto - Web Server Scanner</SelectItem>
                  <SelectItem value="nuclei">Nuclei - Template-based Scanner</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button 
            onClick={handleScan} 
            disabled={!target || !selectedTool}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
          >
            <Play className="w-4 h-4 mr-2" />
            Run Scan
          </Button>
        </Card>

        <Card className="p-6 bg-card border-primary/20">
          <h2 className="text-xl font-semibold mb-6 text-foreground">Recent Scans</h2>
          
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Target</TableHead>
                <TableHead className="text-muted-foreground">Tool</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Findings</TableHead>
                <TableHead className="text-muted-foreground">Time</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentScans.map((scan) => (
                <TableRow key={scan.id} className="border-border">
                  <TableCell className="font-medium text-foreground">{scan.target}</TableCell>
                  <TableCell className="text-muted-foreground">{scan.tool}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(scan.status)}
                      <Badge className={`${getStatusBadge(scan.status)} border`}>
                        {scan.status}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-foreground">{scan.findings}</TableCell>
                  <TableCell className="text-muted-foreground">{scan.time}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">
                      View Report
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </main>
    </div>
  );
};

export default Scanner;
