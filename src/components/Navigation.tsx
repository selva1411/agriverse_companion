import { Home, Sprout, Cloud, ShoppingCart, Users, Settings, Tractor, BookOpen, TrendingUp, Leaf, Store } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const navItems = [
    { id: "dashboard", icon: Home, label: "Dashboard" },
    { id: "crops", icon: Sprout, label: "Crops" },
    { id: "weather", icon: Cloud, label: "Weather" },
    { id: "market", icon: ShoppingCart, label: "Market" },
    { id: "community", icon: Users, label: "Community" },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
        <div className="glass-card rounded-none border-x-0 border-b-0 px-2 py-2 mx-auto">
          <div className="flex items-center justify-around">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300",
                  activeTab === item.id
                    ? "text-growth bg-growth/10"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5", activeTab === item.id && "animate-scale-in")} />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 flex-col bg-gradient-to-b from-forest to-forest-deep text-white z-50">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-growth to-sunlight flex items-center justify-center shadow-glow">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl">CropSync AI</h1>
              <p className="text-xs text-white/60">Ultimate Farm OS</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <p className="text-xs font-medium text-white/40 uppercase tracking-wider px-3 mb-3">Main Menu</p>
          {[
            { id: "dashboard", icon: Home, label: "Dashboard" },
            { id: "crops", icon: Sprout, label: "Crop Genius" },
            { id: "weather", icon: Cloud, label: "Climate Command" },
            { id: "market", icon: ShoppingCart, label: "Market Galaxy" },
            { id: "marketplace", icon: Store, label: "Farm Marketplace" },
            { id: "equipment", icon: Tractor, label: "Equipment Hub" },
            { id: "analytics", icon: TrendingUp, label: "Farm Analytics" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-300",
                activeTab === item.id
                  ? "bg-white/15 text-white shadow-lg"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}

          <p className="text-xs font-medium text-white/40 uppercase tracking-wider px-3 mt-6 mb-3">Community</p>
          {[
            { id: "community", icon: Users, label: "Farmer Network" },
            { id: "learn", icon: BookOpen, label: "Learning Academy" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-300",
                activeTab === item.id
                  ? "bg-white/15 text-white shadow-lg"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Settings */}
        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300">
            <Settings className="w-5 h-5" />
            <span className="font-medium">Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Navigation;