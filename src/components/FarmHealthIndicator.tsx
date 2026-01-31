import { Thermometer, Droplets, Wind, Eye, Gauge, Sunrise, Sunset, Droplet, TrendingUp, Target, Zap } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiService, FarmHealthData } from "../services/api";

const FarmHealthIndicator = () => {
  // Fetch comprehensive farm health data using React Query with automatic refresh
  const { data: farmHealthData, isLoading, isError, refetch } = useQuery<FarmHealthData, Error>({
    queryKey: ['farmHealth'],
    queryFn: () => apiService.getFarmHealth(),
    staleTime: 5 * 60 * 1000, // 5 minutes - consider data stale after 5 mins
    gcTime: 10 * 60 * 1000, // 10 minutes - garbage collection time
    refetchInterval: 300000, // Auto-refresh every 5 minutes
  });

  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-6 animate-pulse">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Farm Health & Water Efficiency</h2>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-secondary/30 rounded-2xl p-4">
              <div className="h-4 bg-gray-200 rounded w-12 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-8"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="glass-card rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Farm Health & Water Efficiency</h2>
          <button 
            onClick={() => refetch()}
            className="text-sm bg-primary text-primary-foreground px-3 py-1 rounded-lg hover:opacity-90 transition-opacity"
          >
            Retry
          </button>
        </div>
        
        <div className="text-center py-8">
          <p className="text-muted-foreground">Unable to load farm health data</p>
          <button 
            onClick={() => refetch()}
            className="mt-4 text-primary hover:underline"
          >
            Click to retry
          </button>
        </div>
      </div>
    );
  }

  const { weather, waterMetrics, overallHealth } = farmHealthData;

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Farm Health & Water Efficiency</h2>
        <button 
          onClick={() => refetch()}
          className="text-sm bg-primary text-primary-foreground px-3 py-1 rounded-lg hover:opacity-90 transition-opacity"
        >
          Refresh
        </button>
      </div>
      
      {/* Overall Health Score */}
      <div className="mb-6 p-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">Overall Farm Health</h3>
            <p className="text-sm opacity-80">Combined health assessment</p>
          </div>
          <div className="text-3xl font-bold">{overallHealth}%</div>
        </div>
        <div className="mt-2 w-full bg-white/20 rounded-full h-2">
          <div 
            className="bg-white h-2 rounded-full" 
            style={{ width: `${overallHealth}%` }}
          ></div>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Water Saving Score Card */}
        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Droplet className="w-5 h-5" />
            <span className="text-sm font-medium">Water Score</span>
          </div>
          <div className="text-2xl font-bold">{waterMetrics?.waterSavingScore}%</div>
          <div className="text-xs opacity-80 mt-1">
            {waterMetrics?.waterSavingScore > 80 ? 'Excellent' : 
             waterMetrics?.waterSavingScore > 60 ? 'Good' : 
             waterMetrics?.waterSavingScore > 40 ? 'Fair' : 'Needs Improvement'}
          </div>
        </div>
        
        {/* Temperature Card */}
        <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Thermometer className="w-5 h-5" />
            <span className="text-sm font-medium">Temperature</span>
          </div>
          <div className="text-2xl font-bold">{weather?.temperature}°C</div>
          <div className="text-xs opacity-80 mt-1">Feels like {weather?.feelsLike}°C</div>
        </div>
        
        {/* Humidity Card */}
        <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-5 h-5" />
            <span className="text-sm font-medium">Humidity</span>
          </div>
          <div className="text-2xl font-bold">{weather?.humidity}%</div>
          <div className="text-xs opacity-80 mt-1">Moisture level</div>
        </div>
        
        {/* Water Efficiency Card */}
        <div className="bg-gradient-to-br from-teal-500 to-green-600 rounded-2xl p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5" />
            <span className="text-sm font-medium">Efficiency</span>
          </div>
          <div className="text-2xl font-bold">{waterMetrics?.irrigationEfficiency}%</div>
          <div className="text-xs opacity-80 mt-1">
            {waterMetrics?.waterSaved > 0 ? `Saved ${waterMetrics.waterSaved}L` : 'On target'}
          </div>
        </div>
      </div>
      
      {/* Additional Weather Details */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-secondary/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Gauge className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Pressure</span>
          </div>
          <div className="text-lg font-semibold">{weather?.pressure} hPa</div>
        </div>
        
        <div className="bg-secondary/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Sunrise className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Sunrise</span>
          </div>
          <div className="text-lg font-semibold">{weather?.sunrise}</div>
        </div>
        
        <div className="bg-secondary/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Sunset className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Sunset</span>
          </div>
          <div className="text-lg font-semibold">{weather?.sunset}</div>
        </div>
        
        <div className="bg-secondary/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
            <span className="text-xs text-muted-foreground">UV Index</span>
          </div>
          <div className="text-lg font-semibold">{weather?.uvIndex}</div>
        </div>
      </div>
      
      {/* Water Usage Summary */}
      <div className="mt-6 p-4 bg-secondary/20 rounded-2xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Target className="w-4 h-4" /> Daily Water Usage
          </h3>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Goal</div>
            <div className="text-lg font-semibold">{waterMetrics?.dailyGoal}L</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Used</div>
            <div className="text-lg font-semibold">{waterMetrics?.achieved}L</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Saved</div>
            <div className="text-lg font-semibold text-green-600">+{waterMetrics?.waterSaved}L</div>
          </div>
        </div>
        
        <div className="mt-3 w-full bg-secondary rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full" 
            style={{ width: `${(waterMetrics?.achieved! / waterMetrics?.dailyGoal!) * 100}%` }}
          ></div>
        </div>
      </div>
      
      {/* Water-Saving Recommendations */}
      <div className="mt-6 p-4 bg-secondary/20 rounded-2xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> Water Tips
          </h3>
        </div>
        
        <ul className="space-y-2">
          {waterMetrics?.recommendations.slice(0, 3).map((tip, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <span className="text-green-500 mt-1">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FarmHealthIndicator;