import { Bell, Search, Flame, User, BookOpen, Target, TreePine, Play, BarChart3, Users, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NavLink } from "react-router-dom";

const Navigation = () => {
  const navItems = [
    { name: "Dashboard", path: "/", icon: Target },
    { name: "Practice", path: "/practice", icon: Play },
    { name: "Skill Tree", path: "/skill-tree", icon: TreePine },
    { name: "Lessons", path: "/lessons", icon: BookOpen },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Peers", path: "/peers", icon: Users },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <nav className="border-b border-border bg-background shadow-md px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo and Main Navigation */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8">
              <img src="/logo.png" alt="AlgoMate Logo" className="h-full w-auto" />
            </div>
            <span className="font-semibold text-lg text-foreground">AlgoMate</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
            <Input
              placeholder="Search problems, concepts..."
              className="pl-10 w-64 bg-muted/50 border-0"
            />
          </div>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-primary text-xs">
              3
            </Badge>
          </Button>

          {/* Streak */}
          <div className="flex items-center space-x-2 bg-streak/10 text-streak-foreground px-3 py-2 rounded-full">
            <Flame className="w-4 h-4 text-streak" />
            <span className="font-semibold text-sm">7</span>
          </div>

          {/* Avatar */}
          <Avatar className="w-8 h-8">
            <AvatarImage src="/placeholder-avatar.png" />
            <AvatarFallback className="bg-primary text-primary-foreground">TH</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;