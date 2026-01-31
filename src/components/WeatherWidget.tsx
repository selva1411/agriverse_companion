import React, { useState } from "react";
import { Cloud, Droplets, Sun, Wind, Thermometer, MapPin, Gauge, Eye } from "lucide-react";
import GlassCard from "./GlassCard";
import { WeatherData } from "@/services/api";

interface WeatherWidgetProps {
  weatherData?: WeatherData;
}

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ weatherData }) => {
  // Use mock data if no weather data is provided
  const currentWeather = weatherData || {
    location: "Delhi, India",
    latitude: 28.6139,
    longitude: 77.2090,
    temperature: 32,
    humidity: 65,
    condition: "Clear skies",
    precipitation: 0,
    windSpeed: 8,
    pressure: 1013,
    uvIndex: 6
  };

  const forecast = [
    { day: "Today", icon: Sun, temp: `${currentWeather.temperature}°`, condition: currentWeather.condition },
    { day: "Tomorrow", icon: Cloud, temp: `${currentWeather.temperature - 2}°`, condition: "Partly Cloudy" },
    { day: "Wednesday", icon: Droplets, temp: `${currentWeather.temperature - 4}°`, condition: "Light Rain" },
    { day: "Thursday", icon: Sun, temp: `${currentWeather.temperature + 1}°`, condition: "Sunny" },
    { day: "Friday", icon: Cloud, temp: `${currentWeather.temperature - 1}°`, condition: "Cloudy" },
  ];

  // Get appropriate weather icon based on condition
  const getWeatherIcon = (condition: string) => {
    const conditionLower = condition.toLowerCase();
    if (conditionLower.includes('rain')) return Droplets;
    if (conditionLower.includes('cloud')) return Cloud;
    return Sun;
  };

  const WeatherIcon = getWeatherIcon(currentWeather.condition);

  return (
    <GlassCard className="animate-slide-up" style={{ animationDelay: "400ms" } as React.CSSProperties}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold font-display text-foreground">Weather Intelligence</h3>
          <div className="flex items-center gap-1 mt-1">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">{currentWeather.location}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-growth animate-pulse" />
          <span className="text-xs text-muted-foreground">Live</span>
        </div>
      </div>

      {/* Current Weather */}
      <div className="flex items-center gap-6 mb-6 p-4 rounded-2xl bg-gradient-to-r from-sunlight/10 to-growth/10">
        <div className="relative">
          <WeatherIcon className="w-16 h-16 text-sunlight animate-rotate-slow" style={{ animationDuration: "20s" }} />
          <div className="absolute inset-0 w-16 h-16 bg-sunlight/20 rounded-full blur-xl" />
        </div>
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-bold font-display text-foreground">{currentWeather.temperature}°</span>
            <span className="text-xl text-muted-foreground">C</span>
          </div>
          <p className="text-muted-foreground">{currentWeather.condition}</p>
        </div>
      </div>

      {/* Weather Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
          <Droplets className="w-5 h-5 text-sky-blue" />
          <div>
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="font-semibold text-foreground">{currentWeather.humidity}%</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
          <Wind className="w-5 h-5 text-rain" />
          <div>
            <p className="text-xs text-muted-foreground">Wind Speed</p>
            <p className="font-semibold text-foreground">{currentWeather.windSpeed} km/h</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
          <Gauge className="w-5 h-5 text-coral" />
          <div>
            <p className="text-xs text-muted-foreground">Pressure</p>
            <p className="font-semibold text-foreground">{currentWeather.pressure} hPa</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-3 rounded-xl bg-secondary/50">
          <Eye className="w-5 h-5 text-amber-500" />
          <div>
            <p className="text-xs text-muted-foreground">UV Index</p>
            <p className="font-semibold text-foreground">{currentWeather.uvIndex}/10</p>
          </div>
        </div>
      </div>

      {/* 5-Day Forecast */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">5-Day Forecast</h4>
        <div className="space-y-2">
          {forecast.map((day, index) => (
            <div
              key={day.day}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground w-20">{day.day}</span>
                <day.icon className={`w-5 h-5 ${index === 0 ? "text-sunlight" : "text-muted-foreground"}`} />
                <span className="text-sm text-foreground">{day.condition}</span>
              </div>
              <span className="font-semibold text-foreground">{day.temp}</span>
            </div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};

export default WeatherWidget;