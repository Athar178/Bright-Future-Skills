import { Link, useLocation } from "wouter";
import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Nav() {
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group" data-testid="link-home">
            <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight">Bright Future</span>
          </a>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/">
            <a 
              className={`text-sm font-medium transition-colors hover:text-primary ${location === "/" ? "text-primary" : "text-muted-foreground"}`}
              data-testid="nav-home"
            >
              Home
            </a>
          </Link>
          <Link href="/skills">
            <a 
              className={`text-sm font-medium transition-colors hover:text-primary ${location === "/skills" ? "text-primary" : "text-muted-foreground"}`}
              data-testid="nav-skills"
            >
              Our Skills
            </a>
          </Link>
          <Button asChild className="rounded-full px-6 shadow-sm hover:shadow-md transition-all">
            <Link href="/skills" data-testid="btn-enroll">Start Learning</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}