import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Target, TrendingUp } from "lucide-react";

interface ProgressCardProps {
  title: string;
  progress: number;
  totalSessions: number;
  completedSessions: number;
  nextSession?: string;
  category: "mindfulness" | "fitness" | "nutrition" | "sleep";
  streak?: number;
}

const categoryColors = {
  mindfulness: "bg-gradient-wellness",
  fitness: "bg-gradient-support", 
  nutrition: "bg-gradient-calm",
  sleep: "bg-primary"
};

const categoryIcons = {
  mindfulness: "🧘‍♀️",
  fitness: "💪",
  nutrition: "🥗", 
  sleep: "😴"
};

const ProgressCard = ({ 
  title, 
  progress, 
  totalSessions, 
  completedSessions, 
  nextSession, 
  category,
  streak = 0 
}: ProgressCardProps) => {
  return (
    <Card className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 ${categoryColors[category]} rounded-xl flex items-center justify-center text-lg group-hover:scale-110 transition-smooth`}>
              {categoryIcons[category]}
            </div>
            <div>
              <CardTitle className="text-lg">{title}</CardTitle>
              <p className="text-sm text-muted-foreground">
                {completedSessions} of {totalSessions} sessions
              </p>
            </div>
          </div>
          {streak > 0 && (
            <Badge variant="secondary" className="bg-support-soft text-support border-0">
              🔥 {streak} day streak
            </Badge>
          )}
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {nextSession && (
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Next session: {nextSession}</span>
          </div>
        )}
        
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">15 min avg</span>
            </div>
            <div className="flex items-center space-x-1">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-primary font-medium">+12% this week</span>
            </div>
          </div>
          
          <Button size="sm" variant="calm" className="hover:scale-105 transition-smooth">
            Continue
            <Target className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProgressCard;