import { TrendingUp, TrendingDown, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { MarketPrice } from "@/services/api";

interface MarketTickerProps {
  marketPrices?: MarketPrice[];
}

interface MarketItem {
  name: string;
  price: string;
  change: number;
  unit: string;
  changeAmount: number;
}

const MarketTicker: React.FC<MarketTickerProps> = ({ marketPrices }) => {
  const [offset, setOffset] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  // Use mock data if no market prices are provided
  const marketData: MarketItem[] = marketPrices?.map(price => ({
    name: price.commodity,
    price: `₹${price.price.toLocaleString()}`,
    change: parseFloat(price.trend.replace(/[^\d.-]/g, '')) || 0,
    unit: price.unit,
    changeAmount: price.changeAmount || 0
  })) || [
    { name: "Wheat", price: "₹2,450", change: 2.5, unit: "/quintal", changeAmount: 60 },
    { name: "Rice (Basmati)", price: "₹3,800", change: -1.2, unit: "/quintal", changeAmount: -45 },
    { name: "Cotton", price: "₹7,200", change: 3.8, unit: "/quintal", changeAmount: 270 },
    { name: "Sugarcane", price: "₹350", change: 0.5, unit: "/quintal", changeAmount: 2 },
    { name: "Soybean", price: "₹4,100", change: -0.8, unit: "/quintal", changeAmount: -33 },
    { name: "Mustard", price: "₹5,500", change: 1.9, unit: "/quintal", changeAmount: 105 },
    { name: "Maize", price: "₹1,850", change: 2.1, unit: "/quintal", changeAmount: 39 },
    { name: "Groundnut", price: "₹5,800", change: -2.3, unit: "/quintal", changeAmount: -133 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prev) => prev - 1);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Update last updated time when market data changes
    setLastUpdated(new Date());
  }, [marketPrices]);

  const resetOffset = () => {
    if (Math.abs(offset) >= 100) {
      setOffset(0);
    }
  };

  useEffect(() => {
    resetOffset();
  }, [offset]);

  // Format time ago
  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
    return `${Math.floor(seconds / 3600)} hr ago`;
  };

  return (
    <div className="w-full overflow-hidden bg-gradient-to-r from-forest via-growth to-forest py-3 animate-fade-in">
      {/* Header with timestamp */}
      <div className="flex items-center justify-between px-4 py-1 bg-black/20">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-white/80">MARKET PRICES</span>
          <div className="flex items-center gap-1 text-white/60 text-xs">
            <Clock className="w-3 h-3" />
            <span>Updated {formatTimeAgo(lastUpdated)}</span>
          </div>
        </div>
        <span className="text-xs text-white/60">Live Updates</span>
      </div>
      
      {/* Market Data Ticker */}
      <div
        className="flex items-center gap-8 whitespace-nowrap py-2"
        style={{ transform: `translateX(${offset}px)` }}
      >
        {[...marketData, ...marketData, ...marketData].map((item, index) => (
          <div key={index} className="flex items-center gap-3 px-4 py-1">
            <span className="font-medium text-white/90 min-w-[80px]">{item.name}</span>
            <span className="font-bold text-white min-w-[70px] text-right">{item.price}</span>
            <span className="text-white/60 text-xs min-w-[60px]">{item.unit}</span>
            <div
              className={`flex items-center gap-1 text-xs font-medium min-w-[60px] ${
                item.change >= 0 ? "text-sunlight" : "text-coral-light"
              }`}
            >
              {item.change >= 0 ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span>{Math.abs(item.change)}%</span>
            </div>
            <div className={`text-xs ${item.changeAmount >= 0 ? "text-sunlight" : "text-coral-light"}`}>
              ({item.changeAmount >= 0 ? '+' : ''}{item.changeAmount})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketTicker;