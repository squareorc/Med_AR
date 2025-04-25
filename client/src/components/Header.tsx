import { Moon, Sun, Pill } from "lucide-react";
import { useDarkMode } from "@/hooks/useDarkMode";

export default function Header() {
  const { theme, toggleTheme } = useDarkMode();

  return (
    <header className="py-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Pill className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-medium text-foreground">MediScan AI Assistant</h1>
        </div>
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
      <p className="text-muted-foreground mt-2">
        Upload or scan your medicine label to get information and ask questions
      </p>
    </header>
  );
}
