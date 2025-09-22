import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BookOpen, Users, Award, Heart, MessageCircle, Calendar } from "lucide-react";

const Authors = () => {
  const featuredAuthors = [
    {
      name: "Dr. Priya Sharma",
      role: "Head of Computer Science",
      department: "Computer Science & Engineering",
      avatar: "/api/placeholder/80/80",
      bio: "Leading researcher in AI and Machine Learning with 15+ years of experience in academia and industry.",
      stats: {
        posts: 42,
        likes: 1240,
        followers: 890
      },
      badges: ["Faculty", "AI Expert", "Published Author"],
      recentPosts: [
        "Future of Artificial Intelligence in Education",
        "Machine Learning Applications in Healthcare"
      ]
    },
    {
      name: "Rahul Krishnan",
      role: "Literary Club President",
      department: "Electronics & Communication",
      avatar: "/api/placeholder/80/80",
      bio: "Passionate writer and tech enthusiast. Leading the literary initiatives at GCET with creative storytelling.",
      stats: {
        posts: 38,
        likes: 980,
        followers: 650
      },
      badges: ["Student Leader", "Creative Writer", "Editor"],
      recentPosts: [
        "The Art of Technical Writing",
        "Campus Chronicles: A Student's Perspective"
      ]
    },
    {
      name: "Prof. Suresh Kumar",
      role: "Research Coordinator",
      department: "Mechanical Engineering",
      avatar: "/api/placeholder/80/80",
      bio: "Veteran educator with expertise in sustainable engineering and innovation in mechanical systems.",
      stats: {
        posts: 29,
        likes: 756,
        followers: 420
      },
      badges: ["Faculty", "Research Expert", "Innovation"],
      recentPosts: [
        "Sustainable Engineering Practices",
        "Industry 4.0 and Its Impact"
      ]
    }
  ];

  const topContributors = [
    {
      name: "Anitha Reddy",
      role: "Alumni (2020)",
      company: "Google",
      posts: 15,
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Vijay Prakash",
      role: "Final Year Student",
      department: "CSE",
      posts: 23,
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Dr. Lakshmi Prasad",
      role: "Assistant Professor",
      department: "ECE",
      posts: 18,
      avatar: "/api/placeholder/50/50"
    },
    {
      name: "Sneha Gupta",
      role: "Alumni (2019)",
      company: "Microsoft",
      posts: 12,
      avatar: "/api/placeholder/50/50"
    }
  ];

  const authorRoles = [
    {
      title: "Faculty Members",
      description: "Academic staff sharing knowledge and insights",
      count: 45,
      icon: BookOpen,
      color: "bg-blue-500"
    },
    {
      title: "Student Contributors",
      description: "Current students sharing their experiences",
      count: 230,
      icon: Users,
      color: "bg-green-500"
    },
    {
      title: "Alumni Network",
      description: "Graduates sharing success stories and advice",
      count: 156,
      icon: Award,
      color: "bg-purple-500"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gradient">Authors</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet the talented writers, faculty, students, and alumni who bring GCET stories to life
          </p>
        </div>

        {/* Author Roles Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {authorRoles.map((role, index) => (
            <Card key={index} className="text-center hover-lift">
              <CardContent className="p-6">
                <div className={`h-16 w-16 rounded-full ${role.color} mx-auto mb-4 flex items-center justify-center`}>
                  <role.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{role.title}</h3>
                <p className="text-muted-foreground mb-3">{role.description}</p>
                <div className="text-2xl font-bold text-primary">{role.count}</div>
                <div className="text-sm text-muted-foreground">Active Authors</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Authors */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Featured <span className="text-gradient">Authors</span>
          </h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {featuredAuthors.map((author, index) => (
              <Card key={index} className="hover-lift">
                <CardHeader className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={author.avatar} />
                    <AvatarFallback>{author.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold">{author.name}</h3>
                  <p className="text-primary font-medium">{author.role}</p>
                  <p className="text-sm text-muted-foreground">{author.department}</p>
                  
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1 justify-center mt-3">
                    {author.badges.map((badge, badgeIndex) => (
                      <Badge key={badgeIndex} variant="secondary" className="text-xs">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{author.bio}</p>
                  
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{author.stats.posts}</div>
                      <div className="text-xs text-muted-foreground">Posts</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{author.stats.likes}</div>
                      <div className="text-xs text-muted-foreground">Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{author.stats.followers}</div>
                      <div className="text-xs text-muted-foreground">Followers</div>
                    </div>
                  </div>

                  {/* Recent Posts */}
                  <div className="space-y-2 mb-4">
                    <h4 className="font-semibold text-sm">Recent Posts:</h4>
                    {author.recentPosts.map((post, postIndex) => (
                      <div key={postIndex} className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors">
                        • {post}
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full">
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Top Contributors */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-8">
            Top <span className="text-gradient">Contributors</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topContributors.map((contributor, index) => (
              <Card key={index} className="hover-lift">
                <CardContent className="p-6 text-center">
                  <Avatar className="h-16 w-16 mx-auto mb-3">
                    <AvatarImage src={contributor.avatar} />
                    <AvatarFallback>{contributor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-bold mb-1">{contributor.name}</h3>
                  <p className="text-sm text-primary mb-1">{contributor.role}</p>
                  {contributor.company && (
                    <p className="text-xs text-muted-foreground mb-2">@ {contributor.company}</p>
                  )}
                  {contributor.department && (
                    <p className="text-xs text-muted-foreground mb-2">{contributor.department}</p>
                  )}
                  <div className="text-lg font-bold text-accent">{contributor.posts}</div>
                  <div className="text-xs text-muted-foreground">Posts</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Join Community CTA */}
        <section className="mt-16 text-center">
          <Card className="card-gradient max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Become an Author</h2>
              <p className="text-muted-foreground mb-6">
                Share your knowledge, experiences, and stories with the GCET community. 
                Join our growing network of contributors and make your voice heard.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="default" size="lg">
                  Start Writing
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Authors;