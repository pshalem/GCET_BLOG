import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Calendar, Award, TrendingUp, Code } from "lucide-react";

const Categories = () => {
  const categories = [
    {
      name: "Student Life",
      description: "Campus experiences, dormitory stories, and student activities",
      postCount: 156,
      icon: Users,
      color: "bg-blue-500",
      posts: [
        "Life in GCET Hostel: A Home Away from Home",
        "Cultural Fest Memories: Celebrating Diversity"
      ]
    },
    {
      name: "Academic Excellence",
      description: "Academic achievements, research papers, and scholarly pursuits",
      postCount: 98,
      icon: BookOpen,
      color: "bg-green-500",
      posts: [
        "GCET Students Excel in National Mathematics Olympiad",
        "Research Publication Guidelines for Undergraduates"
      ]
    },
    {
      name: "Technology & Innovation",
      description: "Latest tech trends, innovations, and technical achievements",
      postCount: 124,
      icon: Code,
      color: "bg-purple-500",
      posts: [
        "AI in Healthcare: GCET's Breakthrough Research",
        "Student-Built Mobile App Wins State Competition"
      ]
    },
    {
      name: "Industry Connect",
      description: "Industry partnerships, internships, and placement success stories",
      postCount: 87,
      icon: TrendingUp,
      color: "bg-orange-500",
      posts: [
        "Partnership with Microsoft: New Opportunities Ahead",
        "Internship Experience at Google: A Student's Journey"
      ]
    },
    {
      name: "Campus Events",
      description: "Festivals, workshops, seminars, and cultural celebrations",
      postCount: 203,
      icon: Calendar,
      color: "bg-pink-500",
      posts: [
        "Tech Fest 2024: Innovation at Its Best",
        "Guest Lecture by Industry Expert on AI Ethics"
      ]
    },
    {
      name: "Alumni Stories",
      description: "Success stories and experiences from GCET graduates",
      postCount: 65,
      icon: Award,
      color: "bg-indigo-500",
      posts: [
        "From GCET to Silicon Valley: An Alumni Success Story",
        "Alumni Mentorship Program Launch"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Blog <span className="text-gradient">Categories</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore diverse topics and stories from the GCET community organized by categories
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Card key={index} className="hover-lift overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-3">
                  <div className={`h-12 w-12 rounded-lg ${category.color} flex items-center justify-center`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{category.name}</h3>
                    <Badge variant="secondary">{category.postCount} posts</Badge>
                  </div>
                </div>
                <p className="text-muted-foreground">{category.description}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                    Recent Posts
                  </h4>
                  {category.posts.map((post, postIndex) => (
                    <div key={postIndex} className="text-sm text-foreground hover:text-primary cursor-pointer transition-colors">
                      • {post}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Categories */}
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Trending <span className="text-gradient">Topics</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Artificial Intelligence", "Campus Life", "Placement Success", "Research Papers",
              "Coding Competitions", "Cultural Events", "Industry Visits", "Alumni Network",
              "Innovation Lab", "Student Projects", "Faculty Achievements", "Sports & Games"
            ].map((tag, index) => (
              <Badge key={index} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                {tag}
              </Badge>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Categories;