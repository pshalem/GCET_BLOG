import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Users, BookOpen, Calendar, Award } from "lucide-react";
import heroImage from "@/assets/hero-campus.jpg";

const HeroSection = () => {
  const stats = [
    { icon: Users, label: "Active Contributors", value: "500+" },
    { icon: BookOpen, label: "Blog Posts", value: "1,200+" },
    { icon: Calendar, label: "Events Covered", value: "150+" },
    { icon: Award, label: "Featured Stories", value: "85+" },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="GCET Campus"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-4xl">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Where GCET
              <span className="block text-accent">Stories Come Alive</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              Connect with our vibrant community of students, faculty, and alumni. 
              Share knowledge, celebrate achievements, and inspire the next generation of engineers.
            </p>
          </div>

          <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              Explore Stories
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 border-white text-white hover:bg-white hover:text-primary">
              Join Community
            </Button>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-scale-in">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-white/10 border-white/20 backdrop-blur-sm hover-lift">
                <CardContent className="p-4 text-center">
                  <stat.icon className="h-8 w-8 text-accent mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Quote of the Day Widget */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <Card className="bg-white/95 backdrop-blur-sm max-w-sm hover-lift">
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground mb-2">Quote of the Day</div>
            <blockquote className="text-foreground italic mb-3">
              "Innovation distinguishes between a leader and a follower."
            </blockquote>
            <div className="text-sm text-primary font-medium">- Steve Jobs</div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HeroSection;