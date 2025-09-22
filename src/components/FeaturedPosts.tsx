import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Clock, Heart, MessageCircle, ArrowRight } from "lucide-react";

const FeaturedPosts = () => {
  const featuredPost = {
    title: "GCET Students Win National Hackathon 2024",
    excerpt: "Our Computer Science team secured first place in the National Tech Innovation Challenge, presenting an AI-powered solution for sustainable agriculture...",
    author: {
      name: "Dr. Priya Sharma",
      role: "Head of Computer Science",
      avatar: "/api/placeholder/40/40",
    },
    category: "Achievements",
    readTime: "5 min read",
    publishedAt: "2 days ago",
    likes: 124,
    comments: 18,
    image: "/api/placeholder/800/400",
  };

  const recentPosts = [
    {
      title: "Alumni Spotlight: From GCET to Google",
      excerpt: "Meet Rajesh Kumar, Class of 2020, who shares his journey from campus to becoming a Senior Software Engineer at Google...",
      author: "Literary Club",
      category: "Alumni Corner",
      readTime: "3 min read",
      publishedAt: "1 day ago",
      image: "/api/placeholder/400/200",
    },
    {
      title: "Upcoming Tech Fest 2024: Registration Open",
      excerpt: "Get ready for the biggest technical festival of the year! Register now for workshops, competitions, and exciting prizes...",
      author: "Event Committee",
      category: "Events",
      readTime: "2 min read",
      publishedAt: "3 days ago",
      image: "/api/placeholder/400/200",
    },
    {
      title: "Research Paper Published in IEEE Journal",
      excerpt: "Faculty and students collaborate on groundbreaking research in Machine Learning applications for healthcare diagnostics...",
      author: "Research Team",
      category: "Research",
      readTime: "6 min read",
      publishedAt: "5 days ago",
      image: "/api/placeholder/400/200",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the latest achievements, insights, and innovations from our GCET community
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Featured Post */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden hover-lift card-gradient">
              <div className="aspect-video bg-muted">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Badge variant="secondary">{featuredPost.category}</Badge>
                  <div className="flex items-center text-sm text-muted-foreground gap-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {featuredPost.publishedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 hover:text-primary transition-colors">
                  {featuredPost.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={featuredPost.author.avatar} />
                      <AvatarFallback>{featuredPost.author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">{featuredPost.author.name}</div>
                      <div className="text-sm text-muted-foreground">{featuredPost.author.role}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Heart className="h-4 w-4" />
                      {featuredPost.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-4 w-4" />
                      {featuredPost.comments}
                    </span>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </div>

          {/* Recent Posts */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold">Recent Posts</h3>
            {recentPosts.map((post, index) => (
              <Card key={index} className="overflow-hidden hover-lift">
                <div className="aspect-video bg-muted">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <Badge variant="outline" className="mb-2">{post.category}</Badge>
                  <h4 className="font-semibold mb-2 line-clamp-2 hover:text-primary transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{post.author}</span>
                    <span>{post.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <Button variant="outline" className="w-full">
              View All Posts
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;