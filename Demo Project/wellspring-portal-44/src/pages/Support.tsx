import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  MessageCircle, 
  Video, 
  Clock, 
  MapPin,
  Heart,
  Users,
  Calendar,
  AlertTriangle,
  Headphones,
  BookOpen,
  ArrowRight,
  Zap,
  Shield,
  CheckCircle
} from "lucide-react";
import supportServicesImage from "@/assets/support-services.jpg";

const Support = () => {
  const crisisResources = [
    {
      title: "24/7 Crisis Hotline",
      description: "Immediate support for students in crisis",
      contact: "988 (Suicide & Crisis Lifeline)",
      availability: "Available 24/7",
      type: "phone",
      urgent: true
    },
    {
      title: "Campus Crisis Team",
      description: "On-campus emergency mental health support",
      contact: "Call Campus Security",
      availability: "24/7 Emergency Response",
      type: "emergency",
      urgent: true
    },
    {
      title: "Crisis Text Line",
      description: "Text-based crisis support",
      contact: "Text HOME to 741741",
      availability: "Available 24/7",
      type: "text",
      urgent: true
    }
  ];

  const supportServices = [
    {
      id: 1,
      title: "Individual Counseling",
      description: "One-on-one sessions with licensed counselors specializing in student mental health.",
      features: ["Licensed therapists", "Flexible scheduling", "Various therapeutic approaches"],
      availability: "Mon-Fri, 9 AM - 6 PM",
      waitTime: "Usually 1-2 weeks",
      type: "Individual",
      icon: Heart
    },
    {
      id: 2,
      title: "Group Therapy Sessions",
      description: "Join supportive group sessions focused on common student challenges.",
      features: ["Peer support", "Guided discussions", "Topic-specific groups"],
      availability: "Various times throughout week",
      waitTime: "Usually same week",
      type: "Group",
      icon: Users
    },
    {
      id: 3,
      title: "Peer Support Programs",
      description: "Connect with trained peer counselors who understand the student experience.",
      features: ["Student-led support", "Informal setting", "Shared experiences"],
      availability: "Mon-Sun, 6 PM - 10 PM",
      waitTime: "Usually same day",
      type: "Peer",
      icon: Users
    },
    {
      id: 4,
      title: "Online Counseling",
      description: "Access mental health support from anywhere through secure video sessions.",
      features: ["Remote accessibility", "Flexible scheduling", "Same qualified counselors"],
      availability: "Extended hours available",
      waitTime: "Usually within 3 days",
      type: "Virtual",
      icon: Video
    }
  ];

  const quickSupport = [
    {
      title: "Wellness Check-In",
      description: "Quick mood assessment and immediate resources",
      icon: CheckCircle,
      action: "Start Check-In",
      color: "bg-gradient-calm"
    },
    {
      title: "Find a Counselor",
      description: "Browse available counselors and book appointments",
      icon: Calendar,
      action: "Browse Counselors",
      color: "bg-gradient-wellness"
    },
    {
      title: "Join Support Group",
      description: "Find and join peer support groups",
      icon: Users,
      action: "Find Groups",
      color: "bg-gradient-support"
    },
    {
      title: "Self-Help Resources",
      description: "Access immediate coping strategies and tools",
      icon: BookOpen,
      action: "View Resources",
      color: "bg-gradient-calm"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">Support Services</h1>
          <p className="text-muted-foreground">
            Professional mental health support and counseling services for students.
          </p>
        </div>

        {/* Crisis Support Section */}
        <div className="mb-12 animate-fade-in">
          <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-6 mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-destructive rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive-foreground" />
              </div>
              <h2 className="text-xl font-bold text-destructive">Emergency Support</h2>
            </div>
            <p className="text-destructive/80 mb-6">
              If you're in immediate danger or having thoughts of self-harm, please reach out for help right now.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {crisisResources.map((resource, index) => (
                <Card key={index} className="border-destructive/30 bg-card/50">
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{resource.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{resource.description}</p>
                    <div className="space-y-2">
                      <p className="font-medium text-destructive">{resource.contact}</p>
                      <p className="text-xs text-muted-foreground">{resource.availability}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Support Actions */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center">
            <Zap className="w-6 h-6 mr-2 text-primary" />
            Quick Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickSupport.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50 cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 ${item.color} rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-smooth`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <Button variant="outline" size="sm" className="bg-card/50 border-border/50 hover:bg-accent w-full">
                      {item.action}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Support Services */}
        <div className="mb-12 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground mb-6">Counseling Services</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {supportServices.map((service) => {
              const Icon = service.icon;
              return (
                <Card key={service.id} className="group hover:shadow-wellness transition-smooth bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-wellness rounded-xl flex items-center justify-center group-hover:scale-110 transition-smooth">
                        <Icon className="w-6 h-6 text-wellness-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-xl">{service.title}</CardTitle>
                          <Badge className="bg-primary/10 text-primary border-0">{service.type}</Badge>
                        </div>
                        <p className="text-muted-foreground mt-2">{service.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/50">
                      <div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>Availability</span>
                        </div>
                        <p className="text-sm font-medium mt-1">{service.availability}</p>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Wait Time</span>
                        </div>
                        <p className="text-sm font-medium mt-1">{service.waitTime}</p>
                      </div>
                    </div>
                    
                    <Button variant="wellness" className="w-full hover:scale-105 transition-smooth">
                      Book Appointment
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Support Image and Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12 animate-fade-in">
          <div>
            <img
              src={supportServicesImage}
              alt="Mental health support counseling session"
              className="w-full h-80 object-cover rounded-2xl shadow-wellness"
            />
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Professional Support Team</h3>
              <p className="text-muted-foreground">
                Our licensed mental health professionals specialize in student well-being and are trained 
                to address the unique challenges of academic life.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Confidential & Safe</p>
                  <p className="text-sm text-muted-foreground">All sessions are completely confidential</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Experienced Counselors</p>
                  <p className="text-sm text-muted-foreground">Licensed professionals with student specialization</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Student-Centered</p>
                  <p className="text-sm text-muted-foreground">Designed specifically for student needs</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <h4 className="font-semibold mb-3">Contact Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>(555) 123-HELP</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>Student Services Building, Room 200</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <span>Monday - Friday, 9:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="animate-fade-in">
          <Card className="bg-gradient-support border-0 text-support-foreground">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">You're Not Alone</h3>
              <p className="text-support-foreground/80 mb-6 max-w-2xl mx-auto">
                Taking care of your mental health is just as important as your physical health. 
                Our support team is here to help you thrive during your academic journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" size="lg" className="bg-card/20 border-support-foreground/30 text-support-foreground hover:bg-card/30">
                  <Headphones className="w-5 h-5" />
                  Schedule Consultation
                </Button>
                <Button variant="wellness" size="lg" className="hover:scale-105 transition-smooth">
                  <MessageCircle className="w-5 h-5" />
                  Start Chat Support
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Support;