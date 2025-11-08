import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProgressCard from "@/components/ProgressCard";
import { 
  TrendingUp, 
  Calendar, 
  Clock,
  BookOpen,
  Heart,
  Activity,
  Brain,
  Users,
  Target,
  Award,
  Bell,
  ArrowRight,
  Sparkles
} from "lucide-react";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

const Dashboard = () => {
  const wellnessPrograms = [
    {
      title: "Mindfulness & Meditation",
      progress: 75,
      totalSessions: 12,
      completedSessions: 9,
      nextSession: "Today, 3:00 PM",
      category: "mindfulness" as const,
      streak: 7
    },
    {
      title: "Fitness Challenge",
      progress: 60,
      totalSessions: 20,
      completedSessions: 12,
      nextSession: "Tomorrow, 7:00 AM",
      category: "fitness" as const,
      streak: 3
    },
    {
      title: "Nutrition Planning",
      progress: 40,
      totalSessions: 8,
      completedSessions: 3,
      nextSession: "Friday, 12:00 PM",
      category: "nutrition" as const
    }
  ];

  const recentActivities = [
    { action: "Completed mindfulness session", time: "2 hours ago", type: "wellness" },
    { action: "Read article: Managing Stress", time: "Yesterday", type: "resource" },
    { action: "Joined study group session", time: "2 days ago", type: "community" },
    { action: "Completed mood check-in", time: "3 days ago", type: "tracking" }
  ];

  const upcomingEvents = [
    { title: "Group Meditation", time: "Today, 3:00 PM", type: "session" },
    { title: "Wellness Workshop", time: "Friday, 2:00 PM", type: "workshop" },
    { title: "Peer Support Group", time: "Monday, 6:00 PM", type: "support" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Welcome back, Alex! 👋
              </h1>
              <p className="text-muted-foreground">
                Here's your wellness journey overview for today.
              </p>
            </div>
            <div className="mt-4 lg:mt-0 flex items-center space-x-4">
              <Badge className="bg-support-soft text-support border-0 px-3 py-1">
                <Target className="w-4 h-4 mr-1" />
                7 day streak!
              </Badge>
              <Button variant="wellness" className="hover:scale-105 transition-smooth">
                <Calendar className="w-4 h-4" />
                Schedule Session
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 animate-fade-in">
          <Card className="bg-gradient-wellness text-wellness-foreground border-0 shadow-wellness">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-wellness-foreground/80 text-sm">Total Sessions</p>
                  <p className="text-2xl font-bold">24</p>
                </div>
                <Activity className="w-8 h-8 text-wellness-foreground/80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-calm text-secondary-foreground border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-secondary-foreground/80 text-sm">Wellness Score</p>
                  <p className="text-2xl font-bold">85%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-secondary-foreground/80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-support text-support-foreground border-0 shadow-wellness">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-support-foreground/80 text-sm">Resources Read</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
                <BookOpen className="w-8 h-8 text-support-foreground/80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-primary-foreground/80 text-sm">Support Hours</p>
                  <p className="text-2xl font-bold">3.5h</p>
                </div>
                <Heart className="w-8 h-8 text-primary-foreground/80" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Active Programs */}
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-foreground">Your Wellness Programs</h2>
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-6">
                {wellnessPrograms.map((program, index) => (
                  <ProgressCard key={index} {...program} />
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <span>Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="calm" className="h-20 flex-col space-y-2">
                    <Brain className="w-6 h-6" />
                    <span className="text-sm">Mood Check</span>
                  </Button>
                  <Button variant="wellness" className="h-20 flex-col space-y-2">
                    <BookOpen className="w-6 h-6" />
                    <span className="text-sm">Resources</span>
                  </Button>
                  <Button variant="support" className="h-20 flex-col space-y-2">
                    <Users className="w-6 h-6" />
                    <span className="text-sm">Find Support</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col space-y-2 bg-card/50">
                    <Award className="w-6 h-6" />
                    <span className="text-sm">Achievements</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span>Upcoming</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-accent/30 hover:bg-accent/50 transition-smooth">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-secondary-accent rounded-full mt-2" />
                    <div>
                      <p className="text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Wellness Tip */}
            <Card className="bg-gradient-calm border-0 text-secondary-foreground animate-fade-in">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-secondary-accent rounded-lg flex items-center justify-center">
                    💡
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Daily Wellness Tip</h3>
                    <p className="text-sm text-secondary-foreground/80">
                      Take 5 minutes to practice deep breathing. It can help reduce stress and improve focus.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;