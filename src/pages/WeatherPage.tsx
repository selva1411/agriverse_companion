import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Cloud, Sun, Droplets, Wind, Thermometer, Eye, MapPin, Calendar } from "lucide-react";
import { apiService } from "@/services/api";
import GlassCard from "@/components/GlassCard";

const WeatherPage = () => {
  const [location, setLocation] = useState("Delhi, India");

  const { data: weatherData, isLoading, refetch } = useQuery({
    queryKey: ['weather-page', location],
    queryFn: () => apiService.getWeather(location),
    select: (result) => result.data,
  });

  const locations = [
    "Delhi, India",
    "Mumbai, India", 
    "Bangalore, India",
    "Chennai, India",
    "Kolkata, India",
    "Hyderabad, India",
    "Pune, India",
    "Ahmedabad, India"
  ];

  const getWeatherIcon = (condition: string) => {
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('rain')) return Droplets;
    if (conditionLower.includes('cloud')) return Cloud;
    return Sun;
  };

  const WeatherIcon = weatherData ? getWeatherIcon(weatherData.condition) : Sun;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Climate Command ☀️
          </h2>
          <p className="text-muted-foreground">Detailed weather insights for your farm</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-secondary/50 px-3 py-2 rounded-lg">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <select 
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-transparent text-sm border-none focus:outline-none"
            >
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => refetch()}
            disabled={isLoading}
            className="px-3 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors disabled:opacity-50"
          >
            <span className="text-sm">Refresh</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
        </div>
      ) : (
        <>
          {/* Current Weather Card */}
          <GlassCard className="p-6">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <WeatherIcon className="w-24 h-24 text-sunlight animate-rotate-slow" style={{ animationDuration: "20s" }} />
                  <div className="absolute inset-0 w-24 h-24 bg-sunlight/20 rounded-full blur-xl" />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-7xl font-bold font-display text-foreground">{weatherData?.temperature || 0}°</span>
                    <span className="text-2xl text-muted-foreground">C</span>
                  </div>
                  <p className="text-xl text-muted-foreground mt-2">{weatherData?.condition || "Loading..."}</p>
                  <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{weatherData?.location || location}</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 flex-1">
                <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
                  <Droplets className="w-5 h-5 text-sky-blue" />
                  <div>
                    <p className="text-xs text-muted-foreground">Humidity</p>
                    <p className="font-semibold text-foreground">{weatherData?.humidity || 0}%</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
                  <Wind className="w-5 h-5 text-rain" />
                  <div>
                    <p className="text-xs text-muted-foreground">Wind Speed</p>
                    <p className="font-semibold text-foreground">{weatherData?.windSpeed || 0} km/h</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
                  <Thermometer className="w-5 h-5 text-coral" />
                  <div>
                    <p className="text-xs text-muted-foreground">Pressure</p>
                    <p className="font-semibold text-foreground">{weatherData?.pressure || 0} hPa</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
                  <Eye className="w-5 h-5 text-amber-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">UV Index</p>
                    <p className="font-semibold text-foreground">{weatherData?.uvIndex || 0}/10</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Detailed Forecast */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((day) => (
              <GlassCard key={day} className="p-4">
                <div className="text-center">
                  <Calendar className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <h3 className="font-semibold text-foreground mb-2">Day {day}</h3>
                  <Cloud className="w-12 h-12 text-sky-blue mx-auto mb-2" />
                  <p className="text-2xl font-bold text-foreground mb-1">
                    {weatherData ? weatherData.temperature + day - 2 : "--"}°
                  </p>
                  <p className="text-sm text-muted-foreground">Partly Cloudy</p>
                  <div className="mt-3 pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground">Precipitation</p>
                    <p className="font-medium text-foreground">10%</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Farming Recommendations */}
          <GlassCard className="p-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">Farming Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <h4 className="font-medium text-green-700 dark:text-green-300 mb-2">Irrigation</h4>
                <p className="text-sm text-green-600 dark:text-green-400">
                  {weatherData?.humidity && weatherData.humidity < 50 
                    ? "Low humidity detected. Consider increasing irrigation." 
                    : "Current humidity levels are optimal for your crops."}
                </p>
              </div>
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <h4 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Planting</h4>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                  {weatherData?.condition?.toLowerCase().includes('rain')
                    ? "Rain expected. Good conditions for planting new seeds."
                    : "Dry conditions. Ideal for soil preparation and transplanting."}
                </p>
              </div>
              <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                <h4 className="font-medium text-orange-700 dark:text-orange-300 mb-2">Harvesting</h4>
                <p className="text-sm text-orange-600 dark:text-orange-400">
                  {weatherData?.temperature && weatherData.temperature > 30
                    ? "Warm temperatures favorable for harvesting wheat and grains."
                    : "Cooler conditions suitable for leafy vegetables harvest."}
                </p>
              </div>
            </div>
          </GlassCard>
        </>
      )}
    </div>
  );
};

export default WeatherPage;