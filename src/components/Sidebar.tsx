import { Link, useLocation } from "react-router-dom";
import { Shield, LayoutDashboard, Scan, FileText, MessageSquare, Settings } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Scan, label: "Scanner", path: "/scanner" },
    { icon: FileText, label: "Reports", path: "/reports" },
    { icon: MessageSquare, label: "AI Assistant", path: "/chat" },
    { icon: Settings, label: "Evaluation", path: "/evaluation" },
  ];

  return (
    <aside className="w-64 bg-card border-r border-primary/20 min-h-screen p-4 flex flex-col">
      <div className="flex items-center gap-3 mb-8 p-4">
        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center animate-glow-pulse">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ASTRA
          </h2>
          <p className="text-xs text-muted-foreground">Security Hub</p>
        </div>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-primary/10 text-primary border border-primary/30 shadow-glow"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="pt-4 border-t border-primary/20 mt-4">
        <div className="px-4 py-2 text-xs text-muted-foreground">
          <p>Logged in as</p>
          <p className="font-semibold text-foreground mt-1">Security Analyst</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
