import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Leaf, Calendar, Heart, Plus } from "lucide-react";
import { apiService } from "@/services/api";
import GlassCard from "@/components/GlassCard";

const CropsPage = () => {
  const { data: cropsData, isLoading } = useQuery({
    queryKey: ['crops'],
    queryFn: apiService.getCrops,
    select: (result) => result.data,
  });

  const cropHealthColors = {
    'Excellent': 'text-emerald-500',
    'Good': 'text-green-500',
    'Fair': 'text-yellow-500',
    'Poor': 'text-red-500'
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Crop Management 🌱
          </h2>
          <p className="text-muted-foreground">Monitor and manage all your crops</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add Crop</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cropsData?.map((crop) => (
          <GlassCard key={crop.id} className="hover:scale-105 transition-transform">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{crop.name}</h3>
                  <p className="text-sm text-muted-foreground">{crop.acres} acres</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                crop.health === 'Excellent' ? 'bg-emerald-100 text-emerald-800' :
                crop.health === 'Good' ? 'bg-green-100 text-green-800' :
                crop.health === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {crop.health}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Status</span>
                <span className="font-medium text-foreground">{crop.status}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Harvest Date</span>
                <span className="font-medium text-foreground">{crop.estimatedHarvest}</span>
              </div>
              <div className="pt-3 border-t border-border">
                <button className="w-full py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {(!cropsData || cropsData.length === 0) && (
        <GlassCard className="text-center py-12">
          <Leaf className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No crops found</h3>
          <p className="text-muted-foreground mb-4">Get started by adding your first crop</p>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
            Add Your First Crop
          </button>
        </GlassCard>
      )}
    </div>
  );
};

export default CropsPage;