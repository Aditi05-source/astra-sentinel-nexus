import Sidebar from "@/components/Sidebar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, ExternalLink, Download } from "lucide-react";
import FileUploadSection from "@/components/FileUploadSection";

const Reports = () => {
  const vulnerabilities = [
    {
      id: 1,
      cve: "CVE-2024-12345",
      title: "SQL Injection in Login Form",
      severity: "critical",
      cvss: 9.8,
      target: "192.168.1.100",
      status: "open",
    },
    {
      id: 2,
      cve: "CVE-2024-23456",
      title: "Cross-Site Scripting (XSS)",
      severity: "high",
      cvss: 7.5,
      target: "example.com",
      status: "patched",
    },
    {
      id: 3,
      cve: "CVE-2023-98765",
      title: "Outdated SSL/TLS Configuration",
      severity: "medium",
      cvss: 5.3,
      target: "10.0.0.45",
      status: "open",
    },
    {
      id: 4,
      cve: "CVE-2024-45678",
      title: "Information Disclosure",
      severity: "low",
      cvss: 3.1,
      target: "test.local",
      status: "investigating",
    },
  ];

  const getSeverityColor = (severity: string) => {
    const colors = {
      critical: "bg-danger/20 text-danger border-danger/30",
      high: "bg-warning/20 text-warning border-warning/30",
      medium: "bg-info/20 text-info border-info/30",
      low: "bg-success/20 text-success border-success/30",
    };
    return colors[severity as keyof typeof colors] || "";
  };

  const getStatusColor = (status: string) => {
    const colors = {
      open: "bg-danger/20 text-danger border-danger/30",
      patched: "bg-success/20 text-success border-success/30",
      investigating: "bg-warning/20 text-warning border-warning/30",
    };
    return colors[status as keyof typeof colors] || "";
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Vulnerability Reports</h1>
          <p className="text-muted-foreground">Detailed analysis of detected security issues</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 bg-danger/10 border-danger/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical</p>
                <p className="text-2xl font-bold text-danger">1</p>
              </div>
              <AlertCircle className="w-8 h-8 text-danger" />
            </div>
          </Card>
          
          <Card className="p-4 bg-warning/10 border-warning/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High</p>
                <p className="text-2xl font-bold text-warning">1</p>
              </div>
              <AlertCircle className="w-8 h-8 text-warning" />
            </div>
          </Card>
          
          <Card className="p-4 bg-info/10 border-info/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Medium</p>
                <p className="text-2xl font-bold text-info">1</p>
              </div>
              <AlertCircle className="w-8 h-8 text-info" />
            </div>
          </Card>
          
          <Card className="p-4 bg-success/10 border-success/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low</p>
                <p className="text-2xl font-bold text-success">1</p>
              </div>
              <AlertCircle className="w-8 h-8 text-success" />
            </div>
          </Card>
        </div>

        <Card className="p-6 bg-card border-primary/20 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">Detected Vulnerabilities</h2>
            <Button className="bg-primary hover:bg-primary/90 shadow-glow">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">CVE ID</TableHead>
                <TableHead className="text-muted-foreground">Title</TableHead>
                <TableHead className="text-muted-foreground">Severity</TableHead>
                <TableHead className="text-muted-foreground">CVSS Score</TableHead>
                <TableHead className="text-muted-foreground">Target</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vulnerabilities.map((vuln) => (
                <TableRow key={vuln.id} className="border-border">
                  <TableCell className="font-mono text-primary">{vuln.cve}</TableCell>
                  <TableCell className="text-foreground">{vuln.title}</TableCell>
                  <TableCell>
                    <Badge className={`${getSeverityColor(vuln.severity)} border uppercase`}>
                      {vuln.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-semibold text-foreground">{vuln.cvss}</TableCell>
                  <TableCell className="text-muted-foreground">{vuln.target}</TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(vuln.status)} border`}>
                      {vuln.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm" className="border-primary/30 hover:bg-primary/10">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card className="p-6 bg-card border-primary/20">
          <h2 className="text-xl font-semibold mb-4 text-foreground">Threat Intelligence</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
              <ExternalLink className="w-4 h-4 text-primary" />
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors">
                National Vulnerability Database (NVD)
              </a>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
              <ExternalLink className="w-4 h-4 text-primary" />
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors">
                Exploit Database (ExploitDB)
              </a>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border border-border">
              <ExternalLink className="w-4 h-4 text-primary" />
              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors">
                Rapid7 Vulnerability Database
              </a>
            </div>
          </div>
        </Card>

        <FileUploadSection />
      </main>
    </div>
  );
};

export default Reports;
