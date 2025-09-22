import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, Users, ArrowRight } from "lucide-react";

const EventsSection = () => {
  const upcomingEvents = [
    {
      title: "Tech Fest 2024",
      description: "Annual technical festival featuring competitions, workshops, and guest lectures",
      date: "March 15-17, 2024",
      time: "9:00 AM onwards",
      location: "Main Campus",
      attendees: 1200,
      status: "Registration Open",
      category: "Festival",
      image: "/api/placeholder/400/250",
    },
    {
      title: "AI & Machine Learning Workshop",
      description: "Hands-on workshop on latest ML techniques with industry experts",
      date: "March 8, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Computer Lab 1",
      attendees: 80,
      status: "Few Seats Left",
      category: "Workshop",
      image: "/api/placeholder/400/250",
    },
    {
      title: "Alumni Meet 2024",
      description: "Connect with graduates and learn about career opportunities",
      date: "March 22, 2024",
      time: "6:00 PM - 9:00 PM",
      location: "Auditorium",
      attendees: 300,
      status: "Coming Soon",
      category: "Networking",
      image: "/api/placeholder/400/250",
    },
  ];

  const pastHighlights = [
    {
      title: "National Conference on Emerging Technologies",
      description: "Successful hosting of 500+ delegates from across India",
      date: "February 2024",
      image: "/api/placeholder/300/200",
    },
    {
      title: "Industry Interface Program",
      description: "Partnership announcements with leading tech companies",
      date: "January 2024",
      image: "/api/placeholder/300/200",
    },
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
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Events & <span className="text-gradient">Announcements</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest happenings, workshops, and celebrations at GCET
          </p>
        </div>

        {/* Upcoming Events */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8">Upcoming Events</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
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
                  <h4 className="text-xl font-bold mb-2">{event.title}</h4>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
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

                  <Button 
                    variant="default" 
                    className="w-full"
                    disabled={event.status === "Coming Soon"}
                  >
                    {event.status === "Registration Open" ? "Register Now" : 
                     event.status === "Few Seats Left" ? "Quick Register" : 
                     "Notify Me"}
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Past Event Highlights */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h3 className="text-2xl font-bold mb-6">Recent Highlights</h3>
            <div className="space-y-6">
              {pastHighlights.map((event, index) => (
                <Card key={index} className="flex overflow-hidden hover-lift">
                  <div className="w-24 h-24 bg-muted flex-shrink-0">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4 flex-1">
                    <h4 className="font-semibold mb-1">{event.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2">
                      {event.description}
                    </p>
                    <div className="text-xs text-muted-foreground">
                      {event.date}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Announcements */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Quick Announcements</h3>
            <Card className="card-gradient">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-primary mb-1">
                      Library Extended Hours
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Library will remain open until 10 PM during exam weeks
                    </p>
                  </div>
                  <div className="border-l-4 border-accent pl-4">
                    <h4 className="font-semibold text-accent mb-1">
                      New Research Lab
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      AI & Data Science lab inauguration on March 1st
                    </p>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-primary mb-1">
                      Placement Drive
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Tech Mahindra campus recruitment starts next week
                    </p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-6">
                  View All Announcements
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;