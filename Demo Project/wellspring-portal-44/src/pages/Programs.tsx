import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Calendar, 
  Clock, 
  Users, 
  Star, 
  ArrowRight,
  Brain,
  Heart,
  Activity,
  Moon,
  Apple,
  Zap,
  CheckCircle,
  Play
} from "lucide-react";

const Programs = () => {
  const featuredPrograms = [
    {
      id: 1,
      title: "21-Day Mindfulness Challenge",
      description: "Build a daily mindfulness practice with guided meditations and reflection exercises.",
      duration: "21 days",
      participants: 1247,
      rating: 4.9,
      difficulty: "Beginner",
      category: "Mindfulness",
      icon: Brain,
      color: "bg-gradient-wellness",
      enrolled: true,
      progress: 65
    },
    {
      id: 2,
      title: "Stress-Free Study Sessions",
      description: "Learn evidence-based techniques to reduce anxiety and improve focus during study time.",
      duration: "2 weeks",
      participants: 892,
      rating: 4.8,
      difficulty: "Intermediate",
      category: "Academic Wellness",
      icon: Zap,
      color: "bg-gradient-support",
      enrolled: false
    },
    {
      id: 3,
      title: "Sleep Better, Study Better",
      description: "Improve your sleep quality with science-backed sleep hygiene practices.",
      duration: "4 weeks",
      participants: 634,
      rating: 4.7,
      difficulty: "Beginner",
      category: "Sleep Health",
      icon: Moon,
      color: "bg-gradient-calm",
      enrolled: true,
      progress: 25
    }
  ];

  const allPrograms = [
    {
      id: 4,
      title: "Nutrition for Mental Health",
      description: "Discover how nutrition affects your mood and cognitive performance.",
      duration: "3 weeks",
      participants: 456,
      rating: 4.6,
      difficulty: "Beginner",
      category: "Nutrition",
      icon: Apple
    },
    {
      id: 5,
      title: "Building Resilience",
      description: "Develop mental resilience to handle academic and personal challenges.",
      duration: "6 weeks",
      participants: 789,
      rating: 4.8,
      difficulty: "Intermediate",
      category: "Mental Health",
      icon: Heart
    },
    {
      id: 6,
      title: "Campus Fitness Challenge",
      description: "Stay active with fun, campus-based fitness activities and challenges.",
      duration: "8 weeks",
      participants: 543,
      rating: 4.5,
      difficulty: "All Levels",
      category: "Fitness",
      icon: Activity
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-primary/10 text-primary";
      case "Intermediate": return "bg-support/10 text-support";
      case "Advanced": return "bg-wellness/10 text-wellness";
      default: return "bg-secondary/10 text-secondary-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Wellness Programs</h1>
          <p className="text-muted-foreground">
            Join evidence-based wellness programs designed specifically for students.
          </p>
        </div>

        {/* My Programs Section */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
            <CheckCircle className="w-6 h-6 mr-2 text-primary" />
            My Active Programs
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredPrograms.filter(p => p.enrolled).map((program) => {
              const Icon = program.icon;
              return (
                <Card key={program.id} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${program.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{program.title}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">{program.category}</p>
                        </div>
                      </div>
                      <Badge className="bg-support-soft text-support border-0">Active</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{program.description}</p>
                    
                    {program.progress && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{program.progress}%</span>
                        </div>
                        <Progress value={program.progress} className="h-2" />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{program.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span>{program.rating}</span>
                        </div>
                      </div>
                      <Button variant="wellness" className="hover:scale-105 transition-smooth">
                        Continue
                        <Play className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Featured Programs */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">Featured Programs</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredPrograms.map((program) => {
              const Icon = program.icon;
              return (
                <Card key={program.id} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className={`w-12 h-12 ${program.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        {program.enrolled ? (
                          <Badge className="bg-support-soft text-support border-0">Enrolled</Badge>
                        ) : (
                          <Badge variant="outline" className="border-border/50">Available</Badge>
                        )}
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                          {program.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{program.category}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">{program.description}</p>
                    
                    <div className="flex items-center space-x-2">
                      <Badge className={getDifficultyColor(program.difficulty)}>
                        {program.difficulty}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-3 text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{program.duration}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{program.participants}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span>{program.rating}</span>
                        </div>
                      </div>
                    </div>

                    <Button 
                      variant={program.enrolled ? "calm" : "wellness"} 
                      className="w-full hover:scale-105 transition-smooth"
                    >
                      {program.enrolled ? "Continue Program" : "Join Program"}
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* All Programs */}
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">All Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPrograms.map((program) => {
              const Icon = program.icon;
              return (
                <Card key={program.id} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-calm rounded-xl flex items-center justify-center group-hover:scale-110 transition-smooth">
                        <Icon className="w-5 h-5 text-secondary-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                          {program.title}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">{program.category}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">{program.description}</p>
                    
                    <div className="flex items-center space-x-2">
                      <Badge className={getDifficultyColor(program.difficulty)}>
                        {program.difficulty}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{program.rating}</span>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full bg-card/50 border-border/50 hover:bg-accent">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 animate-fade-in">
          <Card className="bg-gradient-hero border-0 text-primary-foreground">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Start Your Wellness Journey?</h3>
              <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
                Join thousands of students who have transformed their well-being through our evidence-based programs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="support" size="lg" className="hover:scale-105 transition-smooth">
                  Browse All Programs
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg" className="bg-card/20 border-primary-foreground/30 text-primary-foreground hover:bg-card/30">
                  Get Personalized Recommendations
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Programs;