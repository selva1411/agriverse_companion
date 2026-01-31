import { useState } from "react";
import { Leaf, TrendingUp, Droplets, Thermometer, Wheat, Banknote, Cloud, ShoppingCart, Users, Tractor, BookOpen, Settings, Sprout, Zap, Heart, Store } from "lucide-react";
import ParticleBackground from "@/components/ParticleBackground";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import MarketTicker from "@/components/MarketTicker";
import StatCard from "@/components/StatCard";
import FarmHealthIndicator from "@/components/FarmHealthIndicator";
import WeatherWidget from "@/components/WeatherWidget";
import CropOverview from "@/components/CropOverview";
import QuickActions from "@/components/QuickActions";
import AIAssistant from "@/components/AIAssistant";
import MarketInsights from "@/components/MarketInsights";
import ProfitEstimator from "@/components/ProfitEstimator";
// Import the actual page components
import EquipmentHubPage from "./EquipmentHubPage";
import CommunityPage from "./CommunityPage";
import LearningAcademyPage from "./LearningAcademyPage";
import MarketplacePage from "./MarketplacePage";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleQuickAction = (action: string) => {
    console.log('Quick action triggered:', action);
    switch(action) {
      case 'add_crop':
        setActiveTab('crops');
        break;
      case 'check_weather':
        setActiveTab('weather');
        break;
      case 'view_market':
        setActiveTab('market');
        break;
      case 'calculate_profit':
        setActiveTab('analytics');
        break;
      case 'water_management':
        // Navigate to water management section (could be part of weather or a new section)
        setActiveTab('weather');
        break;
      case 'equipment_status':
        setActiveTab('equipment');
        break;
      case 'learning_hub':
        setActiveTab('learn');
        break;
      case 'farm_analytics':
        setActiveTab('analytics');
        break;
      case 'buy_from_farmers':
        setActiveTab('marketplace');
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-forest via-forest-mid to-forest-deep relative overflow-hidden">
      <ParticleBackground />
      
      {/* Main Content Area - Offset for sidebar */}
      <div className="lg:ml-64">
        {/* Header - Visible on all screens */}
        <Header />
        
        {/* Main Content */}
        <main className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {activeTab === "dashboard" && (
            <div className="space-y-6 animate-fade-in">
              {/* Market Ticker */}
              <MarketTicker />
              
              {/* Stats Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard 
                  title="Total Acres" 
                  value="45" 
                  change="+2.5%" 
                  changeType="positive"
                  icon={Leaf} 
                />
                <StatCard 
                  title="Active Crops" 
                  value="4" 
                  change="+1 crop" 
                  changeType="positive"
                  icon={Sprout} 
                />
                <StatCard 
                  title="Yield (Quintals)" 
                  value="142" 
                  change="+15%" 
                  changeType="positive"
                  icon={Wheat} 
                />
                <StatCard 
                  title="Revenue" 
                  value="₹1.8L" 
                  change="+8%" 
                  changeType="positive"
                  icon={Banknote} 
                />
              </div>
              
              {/* Farm Health */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <FarmHealthIndicator />
                </div>
                <div>
                  <WeatherWidget />
                </div>
              </div>
              
              {/* Quick Actions - Moved under crop overview */}
              <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-3xl p-6 border border-white/30 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Quick Actions</h3>
                      <p className="text-gray-600 dark:text-gray-300">Fast access to essential farming tools</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 rounded-full text-sm font-medium">
                    8 Tools Available
                  </div>
                </div>
                <QuickActions onAction={handleQuickAction} />
              </div>
              
              {/* Crops Overview */}
              <CropOverview />
              
              {/* Market Insights and Profit Estimator Side by Side */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MarketInsights />
                <ProfitEstimator />
              </div>
              
              {/* AI Assistant */}
              <div className="bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-cyan-500/10 backdrop-blur-xl rounded-3xl p-6 border border-white/30 dark:border-white/10 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">AgriVerse Companion</h3>
                    <p className="text-gray-600 dark:text-gray-300">Your intelligent farming assistant</p>
                  </div>
                </div>
                <AIAssistant />
              </div>
            </div>
          )}
          
          {activeTab === "crops" && <CropOverview />}
          {activeTab === "weather" && <WeatherWidget />}
          {activeTab === "market" && <MarketInsights />}
          {activeTab === "marketplace" && <MarketplacePage />}
          {activeTab === "equipment" && <EquipmentHubPage />}
          {activeTab === "community" && <CommunityPage />}
          {activeTab === "learn" && <LearningAcademyPage />}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground">Farm Analytics</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MarketInsights />
                <ProfitEstimator />
              </div>
            </div>
          )}
        </main>
      </div>
      
      {/* Navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default Index;