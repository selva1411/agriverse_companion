import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiService, MarketPrice } from "../services/api";

const MarketInsights = () => {
  // Fetch market prices using React Query with error handling
  const { data: marketPrices, isLoading, isError, refetch } = useQuery<MarketPrice[], Error>({
    queryKey: ['marketPrices'],
    queryFn: () => apiService.getMarketPrices(),
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
    refetchInterval: 600000, // Auto-refresh every 10 minutes
  });

  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-6 animate-pulse">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-foreground">Market Insights</h2>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>
        
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="bg-secondary/30 rounded-2xl p-4">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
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
          <h2 className="text-xl font-bold text-foreground">Market Insights</h2>
          <button 
            onClick={() => refetch()}
            className="text-sm bg-primary text-primary-foreground px-3 py-1 rounded-lg hover:opacity-90 transition-opacity"
          >
            Retry
          </button>
        </div>
        
        <div className="text-center py-8">
          <p className="text-muted-foreground">Unable to load market data</p>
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

  // Helper function to format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Helper function to get trend icon and color
  const getTrendInfo = (trend: string) => {
    if (trend.startsWith('+')) {
      return { icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' };
    } else if (trend.startsWith('-')) {
      return { icon: TrendingDown, color: 'text-red-500', bg: 'bg-red-500/10' };
    }
    return { icon: BarChart3, color: 'text-gray-500', bg: 'bg-gray-500/10' };
  };

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-foreground">Market Insights</h2>
        <button 
          onClick={() => refetch()}
          className="text-sm bg-primary text-primary-foreground px-3 py-1 rounded-lg hover:opacity-90 transition-opacity"
        >
          Refresh
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {marketPrices?.slice(0, 6).map((item, index) => {
          const trendInfo = getTrendInfo(item.trend);
          const TrendIcon = trendInfo.icon;
          
          return (
            <div 
              key={index} 
              className="bg-gradient-to-br from-white/10 to-white/5 border border-border/20 rounded-2xl p-4 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`p-2 rounded-lg ${trendInfo.bg}`}>
                    <DollarSign className={`w-4 h-4 ${trendInfo.color}`} />
                  </div>
                  <h3 className="font-semibold text-foreground">{item.commodity}</h3>
                </div>
                
                <div className={`flex items-center gap-1 ${trendInfo.color}`}>
                  <TrendIcon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.trend}</span>
                </div>
              </div>
              
              <div className="text-2xl font-bold text-foreground">
                {formatCurrency(item.price)}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Per {item.unit}
              </div>
              
              <div className="mt-3 pt-3 border-t border-border/20">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Change:</span>
                  <span className={item.changeAmount >= 0 ? 'text-green-500' : 'text-red-500'}>
                    {item.changeAmount >= 0 ? '+' : ''}{formatCurrency(item.changeAmount)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Market Trends Overview */}
      <div className="bg-secondary/10 rounded-2xl p-4">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Market Trends
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Highest Price:</span>
            <span className="font-medium">
              {marketPrices && marketPrices.length > 0 
                ? `${Math.max(...marketPrices.map(p => p.price)).toLocaleString('en-IN')} (INR)`
                : 'N/A'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Lowest Price:</span>
            <span className="font-medium">
              {marketPrices && marketPrices.length > 0 
                ? `${Math.min(...marketPrices.map(p => p.price)).toLocaleString('en-IN')} (INR)`
                : 'N/A'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Avg. Price:</span>
            <span className="font-medium">
              {marketPrices && marketPrices.length > 0 
                ? `${Math.round(marketPrices.reduce((sum, p) => sum + p.price, 0) / marketPrices.length).toLocaleString('en-IN')} (INR)`
                : 'N/A'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketInsights;