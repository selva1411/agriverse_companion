import { Plus, Cloud, ShoppingCart, Calculator, Droplets, Tractor, BookOpen, TrendingUp, Store } from "lucide-react";
import GlassCard from "@/components/GlassCard";

interface QuickActionsProps {
  onAction: (action: string) => void;
}

const QuickActions = ({ onAction }: QuickActionsProps) => {
  const actions = [
    {
      name: "Add New Crop",
      icon: Plus,
      color: "from-emerald-500 to-green-600",
      action: "add_crop",
      description: "Register new crops"
    },
    {
      name: "Check Weather",
      icon: Cloud,
      color: "from-blue-500 to-cyan-600",
      action: "check_weather",
      description: "Current conditions"
    },
    {
      name: "Market Prices",
      icon: ShoppingCart,
      color: "from-purple-500 to-indigo-600",
      action: "view_market",
      description: "Latest rates"
    },
    {
      name: "Buy from Farmers",
      icon: Store,
      color: "from-orange-500 to-red-600",
      action: "buy_from_farmers",
      description: "Farm marketplace"
    },
    {
      name: "Profit Calculator",
      icon: Calculator,
      color: "from-yellow-500 to-orange-600",
      action: "calculate_profit",
      description: "Estimate earnings"
    },
    {
      name: "Water Management",
      icon: Droplets,
      color: "from-teal-500 to-blue-600",
      action: "water_management",
      description: "Irrigation tools"
    },
    {
      name: "Equipment Status",
      icon: Tractor,
      color: "from-gray-500 to-slate-600",
      action: "equipment_status",
      description: "Machinery hub"
    },
    {
      name: "Learning Hub",
      icon: BookOpen,
      color: "from-indigo-500 to-purple-600",
      action: "learning_hub",
      description: "Farm education"
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {actions.map((action, index) => (
        <button
          key={action.action}
          onClick={() => onAction(action.action)}
          className="group relative"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <GlassCard className="p-5 text-center hover:scale-105 transition-all duration-300 hover:shadow-xl animate-slide-up">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
              <action.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{action.name}</h3>
            <p className="text-xs text-muted-foreground">{action.description}</p>
          </GlassCard>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;