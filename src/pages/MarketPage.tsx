import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp, TrendingDown, ShoppingCart, IndianRupee, Clock, BarChart3 } from "lucide-react";
import { apiService } from "@/services/api";
import GlassCard from "@/components/GlassCard";

const MarketPage = () => {
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'change'>('name');
  const [filterPositive, setFilterPositive] = useState<boolean | null>(null);

  const { data: marketData, isLoading, refetch } = useQuery({
    queryKey: ['market-page'],
    queryFn: apiService.getMarketPrices,
    select: (result) => result.data,
    refetchInterval: 60000, // Refresh every minute
  });

  // Sort and filter data
  const processedData = marketData
    ?.filter(item => filterPositive === null || 
      (filterPositive ? parseFloat(item.trend) >= 0 : parseFloat(item.trend) < 0))
    .sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.commodity.localeCompare(b.commodity);
        case 'price':
          return b.price - a.price;
        case 'change':
          return Math.abs(parseFloat(b.trend)) - Math.abs(parseFloat(a.trend));
        default:
          return 0;
      }
    }) || [];

  const positiveCount = marketData?.filter(item => parseFloat(item.trend) >= 0).length || 0;
  const negativeCount = (marketData?.length || 0) - positiveCount;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Market Galaxy 📈
          </h2>
          <p className="text-muted-foreground">Real-time agricultural commodity prices</p>
        </div>
        <button 
          onClick={() => refetch()}
          disabled={isLoading}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 self-start sm:self-auto"
        >
          Refresh Data
        </button>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-950/30 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Positive Trends</p>
              <p className="text-2xl font-bold text-foreground">{positiveCount}</p>
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-950/30 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Negative Trends</p>
              <p className="text-2xl font-bold text-foreground">{negativeCount}</p>
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/30 flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Commodities</p>
              <p className="text-2xl font-bold text-foreground">{marketData?.length || 0}</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Controls */}
      <GlassCard className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1 bg-secondary/50 rounded-lg text-sm border-none focus:outline-none"
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="change">Change %</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filter:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterPositive(null)}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  filterPositive === null 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-secondary/50 hover:bg-secondary'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterPositive(true)}
                className={`px-3 py-1 text-sm rounded-lg transition-colors flex items-center gap-1 ${
                  filterPositive === true 
                    ? 'bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-200' 
                    : 'bg-secondary/50 hover:bg-secondary'
                }`}
              >
                <TrendingUp className="w-3 h-3" />
                Positive
              </button>
              <button
                onClick={() => setFilterPositive(false)}
                className={`px-3 py-1 text-sm rounded-lg transition-colors flex items-center gap-1 ${
                  filterPositive === false 
                    ? 'bg-red-100 dark:bg-red-950/30 text-red-800 dark:text-red-200' 
                    : 'bg-secondary/50 hover:bg-secondary'
                }`}
              >
                <TrendingDown className="w-3 h-3" />
                Negative
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Market Data Table */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {processedData.map((item, index) => {
            const isPositive = parseFloat(item.trend) >= 0;
            const changeValue = parseFloat(item.trend);
            
            return (
              <GlassCard key={index} className="p-5 hover:scale-[1.02] transition-transform">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isPositive 
                        ? 'bg-green-100 dark:bg-green-950/30' 
                        : 'bg-red-100 dark:bg-red-950/30'
                    }`}>
                      <ShoppingCart className={`w-6 h-6 ${
                        isPositive 
                          ? 'text-green-600 dark:text-green-400' 
                          : 'text-red-600 dark:text-red-400'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.commodity}</h3>
                      <p className="text-sm text-muted-foreground">{item.unit}</p>
                    </div>
                  </div>
                  <div className={`text-right ${
                    isPositive 
                      ? 'text-green-600 dark:text-green-400' 
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    <div className="flex items-center justify-end gap-1">
                      {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span className="font-semibold">{Math.abs(changeValue).toFixed(1)}%</span>
                    </div>
                    <p className="text-xs">₹{item.changeAmount >= 0 ? '+' : ''}{item.changeAmount}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current Price</span>
                    <span className="text-xl font-bold text-foreground flex items-center gap-1">
                      <IndianRupee className="w-4 h-4" />
                      {item.price.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Last Updated</span>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>Just now</span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {processedData.length === 0 && !isLoading && (
        <GlassCard className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No market data available</h3>
          <p className="text-muted-foreground">Try adjusting your filters or refresh the data</p>
        </GlassCard>
      )}
    </div>
  );
};

export default MarketPage;