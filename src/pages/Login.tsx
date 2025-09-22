import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Users, Settings, Shield, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  const roles = [
    {
      value: "admin",
      label: "Admin (Coding Club)",
      description: "Full control over settings, approvals, and backups",
      icon: Shield,
      color: "bg-red-500",
      permissions: ["Full Admin Access", "Content Management", "User Management", "System Settings"]
    },
    {
      value: "editor",
      label: "Editor (Literary Club Lead)",
      description: "Can review, approve, and publish posts",
      icon: Settings,
      color: "bg-blue-500",
      permissions: ["Content Review", "Publish Posts", "Moderate Comments", "Manage Categories"]
    },
    {
      value: "contributor",
      label: "Contributor (Students/Staff/Alumni)",
      description: "Can draft and submit posts for review",
      icon: Users,
      color: "bg-green-500",
      permissions: ["Create Drafts", "Submit Posts", "Comment", "Profile Management"]
    }
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !role) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to continue",
        variant: "destructive",
      });
      return;
    }

    // Simulate login process
    toast({
      title: "Login Successful!",
      description: `Welcome ${roles.find(r => r.value === role)?.label}`,
    });
  };

  const selectedRole = roles.find(r => r.value === role);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Branding */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-4 mb-8">
            <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient">GCET Blog</h1>
              <p className="text-muted-foreground">Geethanjali College of Engineering</p>
            </div>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Welcome to the GCET 
            <span className="text-gradient block">Community Platform</span>
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8">
            Connect with students, faculty, and alumni. Share your stories, 
            achievements, and insights with the GCET community.
          </p>

          {/* Role Information */}
          <div className="grid gap-4">
            {roles.map((roleItem, index) => (
              <Card key={index} className={`text-left hover-lift transition-all ${role === roleItem.value ? 'ring-2 ring-primary' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`h-10 w-10 rounded-lg ${roleItem.color} flex items-center justify-center`}>
                      <roleItem.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{roleItem.label}</h3>
                      <p className="text-sm text-muted-foreground">{roleItem.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <Card className="w-full max-w-md mx-auto card-gradient">
          <CardHeader className="text-center">
            <h2 className="text-2xl font-bold">Sign In</h2>
            <p className="text-muted-foreground">
              Enter your credentials to access the platform
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              
              {/* Role Selection */}
              <div className="space-y-2">
                <Label htmlFor="role">Select Your Role</Label>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((roleItem) => (
                      <SelectItem key={roleItem.value} value={roleItem.value}>
                        <div className="flex items-center gap-3">
                          <roleItem.icon className="h-4 w-4" />
                          {roleItem.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@gcet.edu.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Role Permissions Preview */}
              {selectedRole && (
                <Card className="bg-muted/50">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <selectedRole.icon className="h-4 w-4" />
                      Role Permissions
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedRole.permissions.map((permission, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Button type="submit" variant="hero" className="w-full" size="lg">
                Sign In to GCET Blog
              </Button>

              <Separator />

              <div className="text-center space-y-4">
                <Button variant="outline" className="w-full">
                  Continue with Google
                </Button>
                
                <div className="text-sm text-muted-foreground">
                  <p>Don't have an account? <a href="#" className="text-primary hover:underline">Request Access</a></p>
                  <p><a href="#" className="text-primary hover:underline">Forgot your password?</a></p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;