import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, X, FileJson, FileCode, FileText } from "lucide-react";
import { FilePreview } from "./FilePreview";

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  content: string;
  status: "uploaded" | "processing" | "ready";
}

const FileUploadSection = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const getFileIcon = (type: string) => {
    if (type.includes("json")) return <FileJson className="w-5 h-5 text-primary" />;
    if (type.includes("xml")) return <FileCode className="w-5 h-5 text-accent" />;
    return <FileText className="w-5 h-5 text-info" />;
  };

  const generateMockContent = (fileName: string, type: string): string => {
    if (type.includes("json")) {
      return JSON.stringify({
        scan_results: {
          target: "example.com",
          timestamp: new Date().toISOString(),
          vulnerabilities: [
            {
              cve: "CVE-2024-12345",
              severity: "high",
              cvss: 7.5,
              description: "SQL Injection vulnerability detected",
              affected_component: "login_form",
              remediation: "Update to latest version"
            },
            {
              cve: "CVE-2024-23456",
              severity: "medium",
              cvss: 5.3,
              description: "Cross-Site Scripting (XSS)",
              affected_component: "search_bar",
              remediation: "Implement input sanitization"
            }
          ],
          summary: {
            total_vulnerabilities: 2,
            critical: 0,
            high: 1,
            medium: 1,
            low: 0
          }
        }
      }, null, 2);
    }
    
    if (type.includes("xml")) {
      return `<?xml version="1.0" encoding="UTF-8"?>
<scan_report>
  <metadata>
    <target>192.168.1.100</target>
    <scan_date>${new Date().toISOString()}</scan_date>
    <scanner>Nmap</scanner>
  </metadata>
  <ports>
    <port number="22" state="open" service="ssh"/>
    <port number="80" state="open" service="http"/>
    <port number="443" state="open" service="https"/>
  </ports>
  <vulnerabilities>
    <vulnerability cve="CVE-2024-98765" severity="critical" cvss="9.8">
      <description>Remote Code Execution</description>
      <solution>Apply security patch immediately</solution>
    </vulnerability>
  </vulnerabilities>
</scan_report>`;
    }
    
    return `[${new Date().toISOString()}] ASTRA Security Scan Log
[INFO] Starting vulnerability scan on target: example.com
[INFO] Scan initiated by: admin@astra.sec
[INFO] Scanner: Nuclei v2.9.4
[DEBUG] Loading templates from: /usr/share/nuclei/templates
[INFO] Templates loaded: 4521
[WARN] Detected vulnerable endpoint: /admin/login
[WARN] SQL Injection vulnerability identified
[CRITICAL] CVE-2024-12345 detected - CVSS Score: 9.8
[INFO] Port scan completed: 3 open ports found
[INFO] Port 80 (HTTP) - Open
[INFO] Port 443 (HTTPS) - Open
[INFO] Port 22 (SSH) - Open
[SUCCESS] Scan completed successfully
[INFO] Total vulnerabilities found: 5
[INFO] Report generated at: /var/log/astra/scan_${Date.now()}.json`;
  };

  const handleFileRead = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      const newFile: UploadedFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type || getFileTypeFromName(file.name),
        size: file.size,
        content: content || generateMockContent(file.name, file.type),
        status: "ready"
      };
      setFiles(prev => [...prev, newFile]);
    };
    reader.readAsText(file);
  };

  const getFileTypeFromName = (fileName: string): string => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    if (ext === 'json') return 'application/json';
    if (ext === 'xml') return 'application/xml';
    if (ext === 'log') return 'text/plain';
    return 'text/plain';
  };

  const handleFiles = (fileList: FileList) => {
    const validTypes = ['application/json', 'application/xml', 'text/plain', 'text/xml'];
    const validExtensions = ['.json', '.xml', '.log', '.txt'];
    
    Array.from(fileList).forEach(file => {
      const extension = '.' + file.name.split('.').pop()?.toLowerCase();
      if (validTypes.includes(file.type) || validExtensions.includes(extension)) {
        // Generate mock content for demo
        const mockContent = generateMockContent(file.name, file.type || getFileTypeFromName(file.name));
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: file.type || getFileTypeFromName(file.name),
          size: file.size,
          content: mockContent,
          status: "ready"
        };
        setFiles(prev => [...prev, newFile]);
      }
    });
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const handleSendToKnowledgeBase = () => {
    // Mock action - just show a toast or alert
    alert(`${files.length} file(s) would be sent to Knowledge Base (simulated action)`);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card border-primary/20">
        <h2 className="text-xl font-semibold mb-4 text-foreground">File Upload & Preview</h2>
        
        {/* Drag and Drop Area */}
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive 
              ? 'border-primary bg-primary/10' 
              : 'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-primary" />
          <p className="text-foreground mb-2">Drag and drop files here</p>
          <p className="text-sm text-muted-foreground mb-4">
            Supported formats: .json, .xml, .log, .txt
          </p>
          <input
            type="file"
            id="file-upload"
            className="hidden"
            accept=".json,.xml,.log,.txt"
            multiple
            onChange={handleFileInput}
          />
          <label htmlFor="file-upload">
            <Button className="bg-primary hover:bg-primary/90 shadow-glow cursor-pointer" asChild>
              <span>Browse Files</span>
            </Button>
          </label>
        </div>

        {/* Uploaded Files List */}
        {files.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="text-lg font-semibold text-foreground">Uploaded Files</h3>
            {files.map((file) => (
              <Card key={file.id} className="p-4 bg-muted/50 border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {getFileIcon(file.type)}
                    <div>
                      <p className="text-sm font-medium text-foreground">{file.name}</p>
                      <div className="flex gap-2 items-center">
                        <p className="text-xs text-muted-foreground">{formatFileSize(file.size)}</p>
                        <Badge className="bg-success/20 text-success border-success/30 border text-xs">
                          {file.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(file.id)}
                    className="text-danger hover:text-danger hover:bg-danger/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Card>

      {/* File Previews */}
      {files.length > 0 && (
        <div className="space-y-4">
          {files.map((file) => (
            <FilePreview key={file.id} file={file} />
          ))}
          
          <div className="flex justify-end">
            <Button
              className="bg-primary hover:bg-primary/90 shadow-glow"
              onClick={handleSendToKnowledgeBase}
            >
              Send to Knowledge Base
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploadSection;
