import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  BookOpen, 
  Video, 
  Headphones, 
  Download,
  Heart,
  Clock,
  Star,
  TrendingUp,
  Brain,
  Users,
  Zap
} from "lucide-react";

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Resources", count: 156 },
    { id: "anxiety", name: "Anxiety & Stress", count: 45 },
    { id: "mindfulness", name: "Mindfulness", count: 32 },
    { id: "sleep", name: "Sleep Health", count: 28 },
    { id: "nutrition", name: "Nutrition", count: 25 },
    { id: "fitness", name: "Fitness", count: 26 }
  ];

  const resources = [
    {
      id: 1,
      title: "Managing Academic Stress: A Complete Guide",
      description: "Evidence-based techniques for managing stress during exam periods and heavy coursework.",
      type: "article",
      category: "anxiety",
      duration: "8 min read",
      rating: 4.8,
      downloads: 1234,
      featured: true
    },
    {
      id: 2,
      title: "Guided Meditation for Better Sleep",
      description: "Relaxing guided meditation sessions designed specifically for students with busy minds.",
      type: "audio",
      category: "sleep",
      duration: "15 min",
      rating: 4.9,
      downloads: 856,
      featured: true
    },
    {
      id: 3,
      title: "Mindful Eating for Students",
      description: "Learn how to develop a healthy relationship with food during your academic journey.",
      type: "video",
      category: "nutrition",
      duration: "22 min",
      rating: 4.7,
      downloads: 642
    },
    {
      id: 4,
      title: "Quick Workout Routines for Dorm Life",
      description: "Effective 15-20 minute workouts you can do in your dorm room without equipment.",
      type: "video",
      category: "fitness",
      duration: "18 min",
      rating: 4.6,
      downloads: 789
    },
    {
      id: 5,
      title: "Building Resilience: Overcoming Setbacks",
      description: "Practical strategies for bouncing back from academic and personal challenges.",
      type: "article",
      category: "anxiety",
      duration: "12 min read",
      rating: 4.8,
      downloads: 567
    },
    {
      id: 6,
      title: "Daily Mindfulness Practices",
      description: "Simple mindfulness exercises that fit into your busy student schedule.",
      type: "audio",
      category: "mindfulness",
      duration: "10 min",
      rating: 4.9,
      downloads: 923
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article": return <BookOpen className="w-4 h-4" />;
      case "video": return <Video className="w-4 h-4" />;
      case "audio": return <Headphones className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "article": return "bg-primary/10 text-primary";
      case "video": return "bg-support/10 text-support";
      case "audio": return "bg-wellness/10 text-wellness";
      default: return "bg-primary/10 text-primary";
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Resource Library</h1>
          <p className="text-muted-foreground">
            Discover evidence-based resources to support your mental health and wellness journey.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search resources, topics, or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-3 bg-card/50 border-border/50 focus:border-primary"
              />
            </div>
            <Button variant="outline" className="bg-card/50 border-border/50">
              <Filter className="w-4 h-4" />
              Advanced Filters
            </Button>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`${
                  selectedCategory === category.id 
                    ? "bg-primary shadow-soft" 
                    : "bg-card/50 border-border/50 hover:bg-accent"
                }`}
              >
                {category.name}
                <Badge className="ml-2 text-xs bg-muted text-muted-foreground border-0">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Resources */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-primary" />
            Featured Resources
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {resources.filter(r => r.featured).map((resource) => (
              <Card key={resource.id} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                        {getTypeIcon(resource.type)}
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                          {resource.title}
                        </CardTitle>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge className="bg-support-soft text-support border-0">Featured</Badge>
                          <span className="text-sm text-muted-foreground">{resource.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Download className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{resource.downloads}</span>
                      </div>
                    </div>
                    <Button variant="wellness" size="sm" className="hover:scale-105 transition-smooth">
                      Access Resource
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Resources Grid */}
        <div className="animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">All Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                      {getTypeIcon(resource.type)}
                    </div>
                    <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-smooth">
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-smooth">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {resource.description}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{resource.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{resource.rating}</span>
                    </div>
                  </div>
                  <Button variant="calm" className="w-full mt-4 hover:scale-105 transition-smooth">
                    View Resource
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Access */}
        <div className="mt-12 animate-fade-in">
          <Card className="bg-gradient-calm border-0 text-secondary-foreground">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">Need Immediate Support?</h3>
                <p className="text-secondary-foreground/80 mb-6">
                  Our crisis support team is available 24/7 to help you through difficult times.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="support" size="lg" className="hover:scale-105 transition-smooth">
                    <Zap className="w-5 h-5" />
                    Crisis Support
                  </Button>
                  <Button variant="outline" size="lg" className="bg-card/50 border-secondary-accent hover:bg-card/80">
                    <Users className="w-5 h-5" />
                    Find a Counselor
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Resources;