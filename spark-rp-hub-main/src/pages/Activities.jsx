import { activities } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RPDisplay } from "@/components/EngagementBadge";
import { Calendar, Tag } from "lucide-react";

const categoryColors = {
  Technical: "bg-primary/10 text-primary border-primary/20",
  Academic: "bg-accent/20 text-accent-foreground border-accent/30",
  Social: "bg-success/10 text-success border-success/20",
  Sports: "bg-engagement-medium/10 text-engagement-medium border-engagement-medium/20",
  Cultural: "bg-destructive/10 text-destructive border-destructive/20",
};

const Activities = () => {
  return (
    <div className="container mx-auto space-y-8 px-4 py-8">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Reward Points Activities</h1>
        <p className="mt-1 text-muted-foreground">
          Explore upcoming events and activities to earn reward points
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((activity, i) => (
          <Card
            key={activity.id}
            className="shadow-card transition-all hover:shadow-card-hover animate-fade-in flex flex-col"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="font-display text-lg leading-tight">{activity.name}</CardTitle>
                <Badge
                  variant="outline"
                  className={`shrink-0 text-xs ${categoryColors[activity.category] || ""}`}
                >
                  {activity.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{activity.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(activity.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <RPDisplay points={activity.rewardPoints} size="sm" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Activities;
