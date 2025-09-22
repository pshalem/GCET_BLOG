import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Users, ArrowRight, Star, Mic, Code, Heart } from "lucide-react";

const Events = () => {
  const upcomingEvents = [
    {
      title: "GCET Tech Fest 2024",
      description: "The biggest technical festival of the year featuring coding competitions, robotics challenges, and innovation showcases",
      date: "March 15-17, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "Main Campus",
      attendees: 1200,
      status: "Registration Open",
      category: "Festival",
      featured: true,
      image: "/api/placeholder/600/300",
      highlights: ["Coding Competition", "Robotics Contest", "Innovation Expo", "Guest Lectures"]
    },
    {
      title: "AI & Machine Learning Workshop",
      description: "Comprehensive hands-on workshop covering latest ML techniques and real-world applications",
      date: "March 8, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Computer Lab 1 & 2",
      attendees: 80,
      status: "Few Seats Left",
      category: "Workshop",
      featured: false,
      image: "/api/placeholder/400/200",
      highlights: ["Hands-on Training", "Industry Experts", "Certificate Provided"]
    },
    {
      title: "Alumni Networking Meet 2024",
      description: "Connect with successful GCET graduates, learn about career opportunities and industry insights",
      date: "March 22, 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Main Auditorium",
      attendees: 300,
      status: "Registration Open",
      category: "Networking",
      featured: false,
      image: "/api/placeholder/400/200",
      highlights: ["Career Guidance", "Industry Insights", "Networking", "Success Stories"]
    },
    {
      title: "Research Paper Presentation",
      description: "Students and faculty present their latest research findings and innovations",
      date: "March 12, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "Conference Hall",
      attendees: 150,
      status: "Registration Open",
      category: "Academic",
      featured: false,
      image: "/api/placeholder/400/200",
      highlights: ["Research Showcase", "Peer Review", "Innovation Awards"]
    }
  ];

  const pastEvents = [
    {
      title: "National Conference on Emerging Technologies",
      description: "Successfully hosted 500+ delegates from across India",
      date: "February 2024",
      attendees: 500,
      category: "Conference",
      image: "/api/placeholder/300/200",
      highlights: ["500+ Delegates", "20+ Speakers", "Research Papers"]
    },
    {
      title: "Industry Interface Program",
      description: "Partnership announcements with leading tech companies",
      date: "January 2024",
      attendees: 200,
      category: "Industry",
      image: "/api/placeholder/300/200",
      highlights: ["Industry Partnerships", "Placement Opportunities", "MoUs Signed"]
    },
    {
      title: "Cultural Fest - Harmony 2024",
      description: "Celebrating diversity and talent with music, dance, and art",
      date: "December 2023",
      attendees: 800,
      category: "Cultural",
      image: "/api/placeholder/300/200",
      highlights: ["Music Competitions", "Dance Performances", "Art Exhibition"]
    }
  ];

  const eventCategories = [
    { name: "Technical", icon: Code, count: 45, color: "bg-blue-500" },
    { name: "Cultural", icon: Heart, count: 32, color: "bg-pink-500" },
    { name: "Academic", icon: Star, count: 28, color: "bg-green-500" },
    { name: "Workshops", icon: Mic, count: 56, color: "bg-purple-500" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Registration Open":
        return "bg-success text-success-foreground";
      case "Few Seats Left":
        return "bg-warning text-warning-foreground";
      case "Coming Soon":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-secondary text-secondary-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Campus <span className="text-gradient">Events</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with exciting events, workshops, and celebrations happening at GCET
          </p>
        </div>

        {/* Event Categories */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {eventCategories.map((category, index) => (
            <Card key={index} className="text-center hover-lift cursor-pointer">
              <CardContent className="p-6">
                <div className={`h-16 w-16 rounded-full ${category.color} mx-auto mb-4 flex items-center justify-center`}>
                  <category.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-2">{category.name}</h3>
                <div className="text-2xl font-bold text-primary">{category.count}</div>
                <div className="text-sm text-muted-foreground">Events This Year</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Event */}
        {upcomingEvents.filter(event => event.featured).map((event, index) => (
          <section key={index} className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Featured <span className="text-gradient">Event</span>
            </h2>
            <Card className="overflow-hidden hover-lift">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto bg-muted">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <Badge variant="secondary">{event.category}</Badge>
                    <Badge className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                  </div>
                  <h3 className="text-3xl font-bold mb-4">{event.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">Event Highlights:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {event.highlights.map((highlight, highlightIndex) => (
                        <div key={highlightIndex} className="flex items-center gap-2 text-sm">
                          <Star className="h-3 w-3 text-accent" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="hero" size="lg" className="flex-1">
                      Register Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="lg">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </section>
        ))}

        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Upcoming <span className="text-gradient">Events</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.filter(event => !event.featured).map((event, index) => (
              <Card key={index} className="overflow-hidden hover-lift">
                <div className="aspect-video bg-muted">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="outline">{event.category}</Badge>
                    <Badge className={getStatusColor(event.status)}>
                      {event.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <Button variant="default" className="w-full">
                    View Details
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* Past Events */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-8">
            Past Event <span className="text-gradient">Highlights</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <Card key={index} className="overflow-hidden hover-lift">
                <div className="aspect-video bg-muted">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">{event.category}</Badge>
                  <h3 className="text-lg font-bold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground mb-3 text-sm">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>{event.date}</span>
                    <span>{event.attendees} attendees</span>
                  </div>
                  <div className="space-y-1">
                    {event.highlights.map((highlight, highlightIndex) => (
                      <div key={highlightIndex} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 text-accent" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Events;