import { Moon, Sun, Pill, Book, HomeIcon } from "lucide-react";
import { useDarkMode } from "@/hooks/useDarkMode";
import { Link, useLocation } from "wouter";

export default function Header() {
  const { theme, toggleTheme } = useDarkMode();
  const [location] = useLocation();

  return (
    <header className="py-4 mb-6 container mx-auto px-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Pill className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-medium text-foreground">MediScan AI Assistant</h1>
        </div>
        <div className="flex items-center space-x-4">
          <nav className="hidden md:flex items-center space-x-6 mr-4">
            <Link href="/">
              <div className={`flex items-center space-x-1 cursor-pointer ${location === "/" ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                <HomeIcon className="h-4 w-4" />
                <span>Home</span>
              </div>
            </Link>
            <Link href="/tutorials">
              <div className={`flex items-center space-x-1 cursor-pointer ${location === "/tutorials" ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                <Book className="h-4 w-4" />
                <span>Tutorials</span>
              </div>
            </Link>
          </nav>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-secondary/10 transition-colors"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile navigation */}
      <div className="md:hidden flex items-center justify-center space-x-8 mt-4">
        <Link href="/">
          <div className={`flex flex-col items-center cursor-pointer ${location === "/" ? "text-primary" : "text-muted-foreground"}`}>
            <HomeIcon className="h-5 w-5 mb-1" />
            <span className="text-xs">Home</span>
          </div>
        </Link>
        <Link href="/tutorials">
          <div className={`flex flex-col items-center cursor-pointer ${location === "/tutorials" ? "text-primary" : "text-muted-foreground"}`}>
            <Book className="h-5 w-5 mb-1" />
            <span className="text-xs">Tutorials</span>
          </div>
        </Link>
      </div>
      
      <p className="text-muted-foreground mt-4 text-center md:text-left">
        {location === "/" 
          ? "Upload or scan your medicine label to get information and ask questions" 
          : "Access important medical tutorials and wellness guides"}
      </p>
    </header>
  );
}
