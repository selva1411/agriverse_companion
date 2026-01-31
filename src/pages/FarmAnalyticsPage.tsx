import { TrendingUp, BarChart3, PieChart, Activity, Calendar, Target, DollarSign, Leaf, Droplets, Sun } from "lucide-react";
import GlassCard from "@/components/GlassCard";

const FarmAnalyticsPage = () => {
  const analyticsData = {
    yieldTrends: [
      { month: "Jan", wheat: 120, rice: 85, corn: 95 },
      { month: "Feb", wheat: 135, rice: 92, corn: 102 },
      { month: "Mar", wheat: 142, rice: 98, corn: 110 },
      { month: "Apr", wheat: 156, rice: 105, corn: 118 },
      { month: "May", wheat: 168, rice: 112, corn: 125 },
      { month: "Jun", wheat: 175, rice: 120, corn: 132 }
    ],
    expenseBreakdown: [
      { category: "Seeds", amount: 45000, percentage: 25 },
      { category: "Fertilizers", amount: 38000, percentage: 21 },
      { category: "Labor", amount: 32000, percentage: 18 },
      { category: "Equipment", amount: 28000, percentage: 16 },
      { category: "Utilities", amount: 22000, percentage: 12 },
      { category: "Other", amount: 15000, percentage: 8 }
    ],
    efficiencyMetrics: {
      waterUsage: 85,
      fertilizerEfficiency: 78,
      pestControl: 92,
      soilHealth: 88
    }
  };

  const kpiCards = [
    { title: "Total Revenue", value: "₹1.8L", change: "+23%", icon: DollarSign, color: "text-green-500" },
    { title: "Yield Per Acre", value: "3.2 Qt", change: "+12%", icon: Leaf, color: "text-blue-500" },
    { title: "Cost Efficiency", value: "₹4,200/acre", change: "-8%", icon: TrendingUp, color: "text-purple-500" },
    { title: "Resource Utilization", value: "87%", change: "+5%", icon: Activity, color: "text-orange-500" }
  ];

  const seasonalInsights = [
    { season: "Kharif 2024", crop: "Rice", expectedYield: "145 Qt", confidence: "High" },
    { season: "Rabi 2024", crop: "Wheat", expectedYield: "175 Qt", confidence: "Very High" },
    { season: "Summer 2024", crop: "Corn", expectedYield: "132 Qt", confidence: "Medium" }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Farm Analytics 📊
          </h2>
          <p className="text-muted-foreground">Data-driven insights for optimal farming decisions</p>
        </div>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          Export Report
        </button>
      </div>

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => (
          <GlassCard key={index} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-3 rounded-xl bg-primary/10`}>
                <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
              </div>
              <div className={`text-right ${parseFloat(kpi.change) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                <TrendingUp className={`w-4 h-4 inline mr-1 ${parseFloat(kpi.change) < 0 ? 'rotate-180' : ''}`} />
                <span className="text-sm font-medium">{kpi.change}</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{kpi.title}</p>
              <p className="text-2xl font-bold text-foreground mt-1">{kpi.value}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Yield Trends Chart */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Yield Trends</h3>
            <BarChart3 className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {analyticsData.yieldTrends.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-1">
                <div className="flex items-end gap-1 w-full justify-center">
                  <div 
                    className="w-3 bg-yellow-500 rounded-t hover:bg-yellow-600 transition-colors"
                    style={{ height: `${(data.wheat / 200) * 100}%` }}
                    title={`Wheat: ${data.wheat} Qt`}
                  ></div>
                  <div 
                    className="w-3 bg-blue-500 rounded-t hover:bg-blue-600 transition-colors" 
                    style={{ height: `${(data.rice / 200) * 100}%` }}
                    title={`Rice: ${data.rice} Qt`}
                  ></div>
                  <div 
                    className="w-3 bg-green-500 rounded-t hover:bg-green-600 transition-colors"
                    style={{ height: `${(data.corn / 200) * 100}%` }}
                    title={`Corn: ${data.corn} Qt`}
                  ></div>
                </div>
                <span className="text-xs text-muted-foreground mt-2">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-muted-foreground">Wheat</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-muted-foreground">Rice</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-muted-foreground">Corn</span>
            </div>
          </div>
        </GlassCard>

        {/* Expense Breakdown */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-foreground">Expense Breakdown</h3>
            <PieChart className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="space-y-3">
            {analyticsData.expenseBreakdown.map((expense, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    index === 0 ? 'bg-yellow-500' :
                    index === 1 ? 'bg-blue-500' :
                    index === 2 ? 'bg-green-500' :
                    index === 3 ? 'bg-purple-500' :
                    index === 4 ? 'bg-orange-500' : 'bg-gray-500'
                  }`}></div>
                  <span className="text-foreground">{expense.category}</span>
                </div>
                <div className="text-right">
                  <p className="font-medium text-foreground">₹{expense.amount.toLocaleString()}</p>
                  <p className="text-sm text-muted-foreground">{expense.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Efficiency Metrics */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold text-foreground mb-4">Operational Efficiency</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="3"
                  strokeDasharray={`${analyticsData.efficiencyMetrics.waterUsage}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{analyticsData.efficiencyMetrics.waterUsage}%</span>
              </div>
            </div>
            <p className="font-medium text-foreground">Water Usage</p>
            <p className="text-sm text-muted-foreground">Efficiency Score</p>
          </div>

          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="3"
                  strokeDasharray={`${analyticsData.efficiencyMetrics.fertilizerEfficiency}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{analyticsData.efficiencyMetrics.fertilizerEfficiency}%</span>
              </div>
            </div>
            <p className="font-medium text-foreground">Fertilizer Efficiency</p>
            <p className="text-sm text-muted-foreground">Nutrient Utilization</p>
          </div>

          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="3"
                  strokeDasharray={`${analyticsData.efficiencyMetrics.pestControl}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{analyticsData.efficiencyMetrics.pestControl}%</span>
              </div>
            </div>
            <p className="font-medium text-foreground">Pest Control</p>
            <p className="text-sm text-muted-foreground">Protection Rate</p>
          </div>

          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  strokeDasharray={`${analyticsData.efficiencyMetrics.soilHealth}, 100`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{analyticsData.efficiencyMetrics.soilHealth}%</span>
              </div>
            </div>
            <p className="font-medium text-foreground">Soil Health</p>
            <p className="text-sm text-muted-foreground">Quality Index</p>
          </div>
        </div>
      </GlassCard>

      {/* Seasonal Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Seasonal Predictions</h3>
          <div className="space-y-4">
            {seasonalInsights.map((insight, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/30">
                <div>
                  <h4 className="font-medium text-foreground">{insight.season}</h4>
                  <p className="text-sm text-muted-foreground">Crop: {insight.crop}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">{insight.expectedYield}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    insight.confidence === 'Very High' ? 'bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-200' :
                    insight.confidence === 'High' ? 'bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-200' :
                    'bg-yellow-100 dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-200'
                  }`}>
                    {insight.confidence} Confidence
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-xl font-semibold text-foreground mb-4">Actionable Insights</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-green-800 dark:text-green-200">Optimal Planting Window</h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    Based on soil temperature and moisture data, the ideal time to plant wheat is within the next 7-10 days.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start gap-3">
                <Droplets className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-800 dark:text-blue-200">Irrigation Optimization</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Reduce water usage by 15% while maintaining yield quality through precision irrigation scheduling.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex items-start gap-3">
                <Sun className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5" />
                <div>
                  <h4 className="font-medium text-purple-800 dark:text-purple-200">Market Timing</h4>
                  <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                    Current market analysis suggests selling wheat in 30-45 days for maximum profit margins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default FarmAnalyticsPage;