import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

const MetricCard = ({ title, value, icon: Icon, trend, variant = "default" }: MetricCardProps) => {
  const variantStyles = {
    default: "border-primary/30 bg-gradient-to-br from-card to-primary/5",
    success: "border-success/30 bg-gradient-to-br from-card to-success/5",
    warning: "border-warning/30 bg-gradient-to-br from-card to-warning/5",
    danger: "border-danger/30 bg-gradient-to-br from-card to-danger/5",
  };

  const iconVariantStyles = {
    default: "bg-primary/20 text-primary",
    success: "bg-success/20 text-success",
    warning: "bg-warning/20 text-warning",
    danger: "bg-danger/20 text-danger",
  };

  return (
    <Card className={`p-6 border ${variantStyles[variant]} hover:shadow-glow transition-all duration-300`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          {trend && (
            <p className="text-xs text-muted-foreground mt-2">{trend}</p>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg ${iconVariantStyles[variant]} flex items-center justify-center`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;
