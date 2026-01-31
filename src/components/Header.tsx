import { Bell, Menu, Search, Sparkles, User } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass-card rounded-none border-x-0 border-t-0 px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Menu */}
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl hover:bg-secondary/50 transition-colors lg:hidden">
              <Menu className="w-5 h-5 text-foreground" />
            </button>
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-forest via-growth to-sunlight flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-forest via-growth to-sunlight opacity-30 blur-md -z-10" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-display font-bold text-lg text-foreground leading-tight">CropSync AI</h1>
                <p className="text-xs text-muted-foreground">Farm Command Center</p>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className={`relative flex-1 max-w-md transition-all duration-300 ${isSearchFocused ? "scale-105" : ""}`}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search crops, weather, markets..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 focus:border-growth/50 focus:ring-2 focus:ring-growth/20 outline-none transition-all text-sm text-foreground placeholder:text-muted-foreground"
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button className="relative p-2.5 rounded-xl hover:bg-secondary/50 transition-colors">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-coral rounded-full border-2 border-background" />
            </button>
            <button className="flex items-center gap-2 p-1.5 pl-3 rounded-xl hover:bg-secondary/50 transition-colors">
              <span className="hidden sm:block text-sm font-medium text-foreground">Farmer Raj</span>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-growth to-forest flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
