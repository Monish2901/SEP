import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

const EngagementBadge = ({ level }) => {
  const styles = {
    High: "bg-engagement-high/15 text-engagement-high border-engagement-high/30",
    Medium: "bg-engagement-medium/15 text-engagement-medium border-engagement-medium/30",
    Low: "bg-engagement-low/15 text-engagement-low border-engagement-low/30",
  };

  return (
    <Badge variant="outline" className={`font-semibold ${styles[level]}`}>
      {level}
    </Badge>
  );
};

export const RPDisplay = ({ points, size = "md" }) => {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
  };
  return (
    <div className="flex items-center gap-1.5">
      <Award className={`${size === "lg" ? "h-7 w-7" : size === "md" ? "h-5 w-5" : "h-4 w-4"} text-gold`} />
      <span className={`font-display font-bold text-gradient-gold ${sizeClasses[size]}`}>
        {points.toLocaleString()}
      </span>
      <span className="text-xs font-medium text-muted-foreground">RP</span>
    </div>
  );
};

export default EngagementBadge;
