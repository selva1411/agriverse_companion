import { useState } from "react";
import { TrendingUp, TrendingDown, AlertTriangle, Target, Coins, Percent, Calculator, Wheat, Scale, IndianRupee } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiService, MarketPrice, Crop } from "../services/api";

interface ProfitCalculation {
  cropName: string;
  quantity: number;
  marketPrice: number;
  revenue: number;
  costs: number;
  profit: number;
  profitMargin: number;
  roi: number;
  breakEvenPrice: number;
  unit: string;
}

const ProfitEstimator = () => {
  // State for form inputs
  const [selectedCrop, setSelectedCrop] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(0);
  const [unit, setUnit] = useState<string>('quintal');
  const [calculation, setCalculation] = useState<ProfitCalculation | null>(null);

  // Fetch market prices
  const { data: marketPrices, isLoading: pricesLoading, isError: pricesError } = useQuery<MarketPrice[], Error>({
    queryKey: ['marketPrices'],
    queryFn: apiService.getMarketPrices,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Fetch crops for selection
  const { data: crops, isLoading: cropsLoading } = useQuery<Crop[], Error>({
    queryKey: ['crops'],
    queryFn: apiService.getCrops,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });

  // Helper function to format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Helper function to get profit color
  const getProfitColor = (profit: number): string => {
    if (profit > 0) return 'text-green-500';
    if (profit < 0) return 'text-red-500';
    return 'text-yellow-500';
  };

  // Helper function to get profit icon
  const getProfitIcon = (profit: number) => {
    if (profit > 0) return <TrendingUp className="w-5 h-5 text-green-500" />;
    if (profit < 0) return <TrendingDown className="w-5 h-5 text-red-500" />;
    return <Target className="w-5 h-5 text-yellow-500" />;
  };

  // Calculate profit based on inputs
  const calculateProfit = () => {
    if (!selectedCrop || quantity <= 0) return;

    // Find market price for selected crop
    const marketPriceData = marketPrices?.find(price => 
      price.commodity.toLowerCase() === selectedCrop.toLowerCase()
    );

    if (!marketPriceData) {
      alert(`Market price not found for ${selectedCrop}`);
      return;
    }

    const pricePerUnit = marketPriceData.price;
    
    // Calculate costs based on crop type and quantity
    const baseCostPerUnit = {
      'wheat': 15000,
      'rice': 18000,
      'corn': 12000,
      'soybean': 20000,
      'cotton': 25000,
      'sugarcane': 10000,
      'barley': 14000,
      'oats': 13000
    }[selectedCrop.toLowerCase()] || 15000;

    const harvestingCostPerUnit = 200; // Per quintal
    
    // Convert quantity to quintals if needed
    const quantityInQuintals = unit === 'kg' ? quantity / 100 : quantity;
    
    const totalCosts = (baseCostPerUnit * quantityInQuintals) + (harvestingCostPerUnit * quantityInQuintals);
    const estimatedRevenue = pricePerUnit * quantityInQuintals;
    const estimatedProfit = estimatedRevenue - totalCosts;
    const profitMargin = estimatedRevenue > 0 ? (estimatedProfit / estimatedRevenue) * 100 : 0;
    const roi = (estimatedProfit / totalCosts) * 100;
    const breakEvenPrice = totalCosts / quantityInQuintals;

    setCalculation({
      cropName: selectedCrop,
      quantity: quantityInQuintals,
      marketPrice: pricePerUnit,
      revenue: estimatedRevenue,
      costs: totalCosts,
      profit: estimatedProfit,
      profitMargin: Number(profitMargin.toFixed(2)),
      roi: Number(roi.toFixed(2)),
      breakEvenPrice: Number(breakEvenPrice.toFixed(2)),
      unit: 'quintal'
    });
  };

  // Reset form
  const resetForm = () => {
    setSelectedCrop('');
    setQuantity(0);
    setUnit('quintal');
    setCalculation(null);
  };

  if (pricesLoading || cropsLoading) {
    return (
      <div className="glass-card rounded-3xl p-6 animate-pulse">
        <div className="flex items-center justify-between mb-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>
        <div className="h-32 bg-gray-200 rounded-xl"></div>
      </div>
    );
  }

  if (pricesError) {
    return (
      <div className="glass-card rounded-3xl p-6">
        <div className="text-center py-8">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-foreground mb-2">Unable to Load Market Data</h2>
          <p className="text-muted-foreground mb-4">Please check your connection and try again</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Profit Estimator</h2>
            <p className="text-muted-foreground">Calculate potential profits before harvesting</p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-2xl p-6 mb-8 border border-white/20">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Scale className="w-5 h-5" />
          Calculate Your Profit
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">Select Crop *</label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
              required
            >
              <option value="">Choose a crop</option>
              {crops?.map((crop) => (
                <option key={crop.id} value={crop.name}>
                  {crop.name}
                </option>
              ))}
              {/* Add common crops if not in user's list */}
              {['Wheat', 'Rice', 'Corn', 'Soybean', 'Cotton', 'Sugarcane', 'Barley', 'Oats']
                .filter(crop => !crops?.some(c => c.name.toLowerCase() === crop.toLowerCase()))
                .map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">Quantity *</label>
            <div className="relative">
              <input
                type="number"
                value={quantity || ''}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none pr-16"
                min="0"
                step="0.1"
                required
                placeholder="Enter quantity"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-transparent text-foreground text-sm focus:outline-none"
              >
                <option value="quintal">quintal</option>
                <option value="kg">kg</option>
              </select>
            </div>
          </div>
          
          <div className="flex items-end gap-2">
            <button
              onClick={calculateProfit}
              disabled={!selectedCrop || quantity <= 0}
              className="flex-1 bg-primary text-primary-foreground px-4 py-3 rounded-xl hover:opacity-90 transition-opacity font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              Calculate
            </button>
            
            <button
              onClick={resetForm}
              className="px-4 py-3 rounded-xl border border-border bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results Display */}
      {calculation && (
        <div className="bg-gradient-to-br from-green-500/10 via-emerald-500/10 to-teal-500/10 rounded-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                calculation.profit > 0 ? 'bg-green-500/20' : 
                calculation.profit < 0 ? 'bg-red-500/20' : 'bg-yellow-500/20'
              }`}>
                {getProfitIcon(calculation.profit)}
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{calculation.cropName} Profit Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  {calculation.quantity} {calculation.unit} at {formatCurrency(calculation.marketPrice)}/quintal
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <div className={`text-2xl font-bold ${getProfitColor(calculation.profit)} flex items-center gap-2`}>
                {getProfitIcon(calculation.profit)}
                {formatCurrency(calculation.profit)}
              </div>
              <div className="text-sm text-muted-foreground">
                {calculation.profitMargin > 0 ? '+' : ''}{calculation.profitMargin}% margin
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-xs text-muted-foreground mb-1">Est. Revenue</div>
              <div className="text-lg font-bold text-green-500">{formatCurrency(calculation.revenue)}</div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-xs text-muted-foreground mb-1">Total Costs</div>
              <div className="text-lg font-bold text-red-500">{formatCurrency(calculation.costs)}</div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-xs text-muted-foreground mb-1">ROI</div>
              <div className={`text-lg font-bold flex items-center justify-center gap-1 ${
                calculation.roi > 0 ? 'text-green-500' : 'text-red-500'
              }`}>
                <Percent className="w-4 h-4" />
                {calculation.roi > 0 ? '+' : ''}{calculation.roi}%
              </div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 text-center">
              <div className="text-xs text-muted-foreground mb-1">Break-even Price</div>
              <div className="text-lg font-bold">{formatCurrency(calculation.breakEvenPrice)}/quintal</div>
            </div>
          </div>
          
          {/* Market Price Info */}
          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <IndianRupee className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium text-foreground">Current Market Information</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Based on current market price of {formatCurrency(calculation.marketPrice)} per quintal for {calculation.cropName}.
              Prices are updated regularly and may vary at time of harvest.
            </div>
          </div>
        </div>
      )}

      {/* Market Prices Reference */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-foreground mb-4">Current Market Prices</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {marketPrices?.slice(0, 8).map((price, index) => (
            <div 
              key={index} 
              className="bg-secondary/20 rounded-xl p-3 border border-border/20 hover:bg-secondary/30 transition-colors"
            >
              <div className="font-medium text-foreground">{price.commodity}</div>
              <div className="text-lg font-bold text-green-500">{formatCurrency(price.price)}</div>
              <div className="text-xs text-muted-foreground">per quintal</div>
              <div className={`text-xs mt-1 ${
                price.trend.startsWith('+') ? 'text-green-500' : 
                price.trend.startsWith('-') ? 'text-red-500' : 'text-yellow-500'
              }`}>
                {price.trend}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfitEstimator;