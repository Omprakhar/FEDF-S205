import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Brain, Users, Sparkles } from "lucide-react";
import wellnessHero from "@/assets/wellness-hero.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img
          src={wellnessHero}
          alt="Students in a peaceful wellness environment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-wellness/10 to-secondary-accent/20" />
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-20 h-20 bg-gradient-wellness rounded-full opacity-20 blur-xl" />
      </div>
      <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: "1s" }}>
        <div className="w-32 h-32 bg-gradient-support rounded-full opacity-15 blur-2xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-fade-in">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-3 bg-card/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-soft">
              <Heart className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">Your wellness journey starts here</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Empowering Student{" "}
            <span className="bg-gradient-wellness bg-clip-text text-transparent">
              Wellness
            </span>{" "}
            & Mental Health
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Access personalized wellness programs, mental health resources, and support services 
            designed specifically for students. Your well-being matters to us.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="hero" className="group">
              Get Started Today
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" size="lg" className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80">
              Learn More
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
            <div className="group bg-card/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-wellness transition-smooth">
              <div className="w-12 h-12 bg-gradient-wellness rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-smooth">
                <Brain className="w-6 h-6 text-wellness-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Mental Health Support</h3>
              <p className="text-sm text-muted-foreground">24/7 counseling and mental health resources</p>
            </div>

            <div className="group bg-card/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-wellness transition-smooth">
              <div className="w-12 h-12 bg-gradient-calm rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-smooth">
                <Sparkles className="w-6 h-6 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Wellness Programs</h3>
              <p className="text-sm text-muted-foreground">Personalized programs for your wellness journey</p>
            </div>

            <div className="group bg-card/60 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-wellness transition-smooth">
              <div className="w-12 h-12 bg-gradient-support rounded-xl mb-4 flex items-center justify-center group-hover:scale-110 transition-smooth">
                <Users className="w-6 h-6 text-support-foreground" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Community Support</h3>
              <p className="text-sm text-muted-foreground">Connect with peers and support groups</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;