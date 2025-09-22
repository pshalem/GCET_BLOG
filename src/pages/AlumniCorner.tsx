import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, Briefcase, GraduationCap, Star, Heart, Trophy, Users } from "lucide-react";

const AlumniCorner = () => {
  const featuredAlumni = [
    {
      name: "Anitha Reddy",
      batch: "2020",
      currentRole: "Senior Software Engineer",
      company: "Google",
      location: "Bangalore, India",
      avatar: "/api/placeholder/100/100",
      story: "From GCET's computer labs to Google's headquarters, my journey has been incredible. The foundation I built at GCET gave me the confidence to pursue my dreams in Silicon Valley.",
      achievements: ["Published Research Papers", "Tech Lead at Google", "Mentoring Program"],
      linkedin: "#",
      category: "Tech Industry"
    },
    {
      name: "Dr. Rajesh Kumar",
      batch: "2018",
      currentRole: "Research Scientist",
      company: "Microsoft Research",
      location: "Seattle, USA",
      avatar: "/api/placeholder/100/100",
      story: "GCET taught me to think beyond boundaries. Today, I'm working on cutting-edge AI research that could change how we interact with technology.",
      achievements: ["PhD from MIT", "15+ Research Publications", "AI Innovation Award"],
      linkedin: "#",
      category: "Research & Academia"
    },
    {
      name: "Priya Krishnan",
      batch: "2019",
      currentRole: "Product Manager",
      company: "Amazon",
      location: "Hyderabad, India",
      avatar: "/api/placeholder/100/100",
      story: "The leadership skills I developed at GCET through various clubs and activities helped me transition from engineering to product management.",
      achievements: ["Product Launch Success", "Team Leadership", "Innovation Awards"],
      linkedin: "#",
      category: "Product & Business"
    }
  ];

  const successStories = [
    {
      title: "From Campus to Startup Founder",
      author: "Vikram Sharma (2017)",
      excerpt: "How GCET's entrepreneurship cell inspired me to start my own fintech company that now serves 100,000+ customers",
      readTime: "5 min read",
      category: "Entrepreneurship",
      image: "/api/placeholder/300/200"
    },
    {
      title: "Research That Changed Healthcare",
      author: "Dr. Meera Patel (2016)",
      excerpt: "My research project at GCET led to a breakthrough in medical imaging technology now used in hospitals worldwide",
      readTime: "7 min read",
      category: "Healthcare Innovation",
      image: "/api/placeholder/300/200"
    },
    {
      title: "Breaking Barriers in Space Technology",
      author: "Karthik Reddy (2015)",
      excerpt: "Journey from GCET to ISRO and contributing to India's space missions including Chandrayaan and Mars Orbiter",
      readTime: "6 min read",
      category: "Space Technology",
      image: "/api/placeholder/300/200"
    }
  ];

  const alumniStats = [
    { icon: Users, label: "Total Alumni", value: "5,000+", color: "text-blue-600" },
    { icon: Briefcase, label: "Placed in Fortune 500", value: "1,200+", color: "text-green-600" },
    { icon: Trophy, label: "Entrepreneurs", value: "150+", color: "text-purple-600" },
    { icon: GraduationCap, label: "Higher Studies", value: "800+", color: "text-orange-600" }
  ];

  const mentorshipProgram = {
    title: "Alumni Mentorship Program",
    description: "Connect with experienced alumni for career guidance, industry insights, and professional development",
    features: [
      "One-on-one mentoring sessions",
      "Industry-specific guidance",
      "Resume and interview preparation",
      "Networking opportunities",
      "Career transition support"
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Alumni <span className="text-gradient">Corner</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Celebrating the achievements and success stories of GCET graduates making their mark across the world
          </p>
        </div>

        {/* Alumni Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {alumniStats.map((stat, index) => (
            <Card key={index} className="text-center hover-lift">
              <CardContent className="p-6">
                <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Alumni */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Featured <span className="text-gradient">Alumni</span>
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {featuredAlumni.map((alumni, index) => (
              <Card key={index} className="hover-lift">
                <CardHeader className="text-center pb-4">
                  <Avatar className="h-24 w-24 mx-auto mb-4">
                    <AvatarImage src={alumni.avatar} />
                    <AvatarFallback>{alumni.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold">{alumni.name}</h3>
                  <p className="text-primary font-semibold">{alumni.currentRole}</p>
                  <p className="text-sm text-muted-foreground">{alumni.company}</p>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground mt-2">
                    <span className="flex items-center gap-1">
                      <GraduationCap className="h-3 w-3" />
                      Batch {alumni.batch}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {alumni.location}
                    </span>
                  </div>
                  <Badge variant="outline" className="mt-3">{alumni.category}</Badge>
                </CardHeader>
                <CardContent>
                  <blockquote className="text-sm text-muted-foreground italic mb-4 border-l-4 border-primary pl-4">
                    "{alumni.story}"
                  </blockquote>
                  
                  <div className="space-y-2 mb-4">
                    <h4 className="font-semibold text-sm">Key Achievements:</h4>
                    {alumni.achievements.map((achievement, achievementIndex) => (
                      <div key={achievementIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 text-accent" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full">
                    Connect on LinkedIn
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Success Stories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Success <span className="text-gradient">Stories</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {successStories.map((story, index) => (
              <Card key={index} className="overflow-hidden hover-lift">
                <div className="aspect-video bg-muted">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">{story.category}</Badge>
                  <h3 className="text-lg font-bold mb-2 hover:text-primary cursor-pointer transition-colors">
                    {story.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{story.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-medium">{story.author}</span>
                    <span>{story.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Mentorship Program */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">
                Alumni <span className="text-gradient">Mentorship Program</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {mentorshipProgram.description}
              </p>
              <div className="space-y-3 mb-6">
                {mentorshipProgram.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent"></div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <Button variant="default" size="lg">
                  Find a Mentor
                </Button>
                <Button variant="outline" size="lg">
                  Become a Mentor
                </Button>
              </div>
            </div>
            <Card className="card-gradient">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <Heart className="h-16 w-16 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-2">Give Back to GCET</h3>
                  <p className="text-muted-foreground">
                    Help shape the next generation of engineers by sharing your experience and knowledge
                  </p>
                </div>
                <Separator className="my-6" />
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">200+</div>
                    <div className="text-sm text-muted-foreground">Active Mentors</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">Students Mentored</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Alumni Events */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-8">
            Upcoming Alumni <span className="text-gradient">Events</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary rounded-lg p-3">
                    <Calendar className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">Annual Alumni Meet 2024</h3>
                    <p className="text-muted-foreground mb-3">
                      Join us for a grand reunion with your batch mates and faculty
                    </p>
                    <div className="text-sm text-muted-foreground mb-4">
                      March 22, 2024 • 6:00 PM - 10:00 PM • Main Campus
                    </div>
                    <Button variant="outline">
                      Register Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent rounded-lg p-3">
                    <Users className="h-6 w-6 text-accent-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">Career Guidance Webinar</h3>
                    <p className="text-muted-foreground mb-3">
                      Interactive session on career transitions and industry trends
                    </p>
                    <div className="text-sm text-muted-foreground mb-4">
                      March 10, 2024 • 3:00 PM - 5:00 PM • Online
                    </div>
                    <Button variant="outline">
                      Join Webinar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AlumniCorner;