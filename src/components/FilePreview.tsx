import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface FilePreviewProps {
  file: {
    id: string;
    name: string;
    type: string;
    content: string;
  };
}

const JsonTreeView = ({ data, level = 0 }: { data: any; level?: number }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const renderValue = (key: string, value: any, path: string) => {
    const isObject = typeof value === 'object' && value !== null;
    const isExpanded = expanded[path];

    if (!isObject) {
      return (
        <div className="flex gap-2 py-1" style={{ paddingLeft: `${level * 20}px` }}>
          <span className="text-primary font-mono">{key}:</span>
          <span className="text-accent font-mono">
            {typeof value === 'string' ? `"${value}"` : String(value)}
          </span>
        </div>
      );
    }

    return (
      <div key={path}>
        <div
          className="flex items-center gap-1 py-1 cursor-pointer hover:bg-muted/50 rounded"
          style={{ paddingLeft: `${level * 20}px` }}
          onClick={() => toggleExpand(path)}
        >
          {isExpanded ? (
            <ChevronDown className="w-4 h-4 text-primary" />
          ) : (
            <ChevronRight className="w-4 h-4 text-primary" />
          )}
          <span className="text-primary font-mono">{key}:</span>
          <span className="text-muted-foreground text-xs">
            {Array.isArray(value) ? `[${value.length}]` : '{...}'}
          </span>
        </div>
        {isExpanded && (
          <div>
            {Object.entries(value).map(([k, v]) =>
              renderValue(k, v, `${path}.${k}`)
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="font-mono text-sm">
      {Object.entries(data).map(([key, value]) =>
        renderValue(key, value, key)
      )}
    </div>
  );
};

const XmlTreeView = ({ content }: { content: string }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const parseXmlToTree = (xmlString: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlString, "text/xml");
    return doc.documentElement;
  };

  const toggleExpand = (path: string) => {
    setExpanded(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const renderNode = (node: Element, level = 0, path = ""): JSX.Element => {
    const nodePath = `${path}/${node.nodeName}`;
    const hasChildren = node.children.length > 0;
    const isExpanded = expanded[nodePath] !== false; // default to true

    const attributes = Array.from(node.attributes);
    const textContent = node.childNodes.length === 1 && node.childNodes[0].nodeType === 3
      ? node.textContent?.trim()
      : null;

    return (
      <div key={nodePath}>
        <div
          className="flex items-start gap-1 py-1 cursor-pointer hover:bg-muted/50 rounded"
          style={{ paddingLeft: `${level * 20}px` }}
          onClick={() => hasChildren && toggleExpand(nodePath)}
        >
          {hasChildren && (
            isExpanded ? (
              <ChevronDown className="w-4 h-4 text-primary mt-0.5" />
            ) : (
              <ChevronRight className="w-4 h-4 text-primary mt-0.5" />
            )
          )}
          {!hasChildren && <span className="w-4" />}
          <span className="text-accent">&lt;{node.nodeName}</span>
          {attributes.map(attr => (
            <span key={attr.name} className="text-info">
              {" "}{attr.name}=<span className="text-success">"{attr.value}"</span>
            </span>
          ))}
          <span className="text-accent">&gt;</span>
          {textContent && (
            <span className="text-foreground ml-1">{textContent}</span>
          )}
        </div>
        {hasChildren && isExpanded && (
          <div>
            {Array.from(node.children).map((child, idx) =>
              renderNode(child, level + 1, `${nodePath}[${idx}]`)
            )}
          </div>
        )}
        {hasChildren && isExpanded && (
          <div style={{ paddingLeft: `${level * 20 + 16}px` }} className="text-accent">
            &lt;/{node.nodeName}&gt;
          </div>
        )}
      </div>
    );
  };

  try {
    const rootNode = parseXmlToTree(content);
    return (
      <div className="font-mono text-sm">
        {renderNode(rootNode)}
      </div>
    );
  } catch (error) {
    return <div className="text-danger">Error parsing XML</div>;
  }
};

const LogTextView = ({ content }: { content: string }) => {
  const lines = content.split('\n');
  
  const getLineColor = (line: string) => {
    if (line.includes('[CRITICAL]') || line.includes('[ERROR]')) return 'text-danger';
    if (line.includes('[WARN]')) return 'text-warning';
    if (line.includes('[SUCCESS]')) return 'text-success';
    if (line.includes('[INFO]')) return 'text-info';
    if (line.includes('[DEBUG]')) return 'text-muted-foreground';
    return 'text-foreground';
  };

  return (
    <div className="font-mono text-sm">
      {lines.map((line, idx) => (
        <div key={idx} className="flex gap-4 py-0.5 hover:bg-muted/30">
          <span className="text-muted-foreground select-none min-w-[3rem] text-right">
            {idx + 1}
          </span>
          <span className={getLineColor(line)}>{line || '\u00A0'}</span>
        </div>
      ))}
    </div>
  );
};

export const FilePreview = ({ file }: FilePreviewProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const renderPreview = () => {
    if (file.type.includes('json')) {
      try {
        const data = JSON.parse(file.content);
        return <JsonTreeView data={data} />;
      } catch (error) {
        return <div className="text-danger">Error parsing JSON</div>;
      }
    }

    if (file.type.includes('xml')) {
      return <XmlTreeView content={file.content} />;
    }

    return <LogTextView content={file.content} />;
  };

  return (
    <Card className="bg-card border-primary/20 overflow-hidden">
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger className="w-full">
          <div className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
            <div className="flex items-center gap-2">
              {isOpen ? (
                <ChevronDown className="w-5 h-5 text-primary" />
              ) : (
                <ChevronRight className="w-5 h-5 text-primary" />
              )}
              <h3 className="text-lg font-semibold text-foreground">Preview: {file.name}</h3>
            </div>
          </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="p-4 bg-muted/20 border-t border-border max-h-[500px] overflow-auto">
            {renderPreview()}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
};
