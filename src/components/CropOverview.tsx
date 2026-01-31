import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Calendar, Ruler, Heart, Eye, Target } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiService, { Crop } from "../services/api";

// Define the form data type without id
type CropFormData = Omit<Crop, 'id'>;

const CropOverview = () => {
  const queryClient = useQueryClient();
  
  // State for form
  const [formData, setFormData] = useState<CropFormData>({ 
    name: '', 
    status: 'Growing', 
    acres: 0, 
    estimatedHarvest: '', 
    health: 'Good' 
  });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Fetch crops with error handling
  const { 
    data: crops = [], 
    isLoading, 
    isError,
    error 
  } = useQuery<Crop[], Error>({
    queryKey: ['crops'],
    queryFn: apiService.getCrops,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });

  // Mutations with error handling
  const addCropMutation = useMutation({
    mutationFn: (newCrop: CropFormData) => apiService.addCrop(newCrop),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
      setFormData({ name: '', status: 'Growing', acres: 0, estimatedHarvest: '', health: 'Good' });
      setShowForm(false);
      console.log('Crop added successfully');
    },
    onError: (error) => {
      console.error('Error adding crop:', error);
      alert('Failed to add crop. Please try again.');
    }
  });

  const updateCropMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Crop> }) => 
      apiService.updateCrop(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
      setEditingId(null);
      setShowForm(false);
      console.log('Crop updated successfully');
    },
    onError: (error) => {
      console.error('Error updating crop:', error);
      alert('Failed to update crop. Please try again.');
    }
  });

  const deleteCropMutation = useMutation({
    mutationFn: (id: number) => apiService.deleteCrop(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
      console.log('Crop deleted successfully');
    },
    onError: (error) => {
      console.error('Error deleting crop:', error);
      alert('Failed to delete crop. Please try again.');
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    if (editingId) {
      updateCropMutation.mutate({ id: editingId, data: formData });
    } else {
      addCropMutation.mutate(formData);
    }
  };

  const handleEdit = (crop: Crop) => {
    console.log('Editing crop:', crop);
    setFormData({
      name: crop.name,
      status: crop.status,
      acres: crop.acres,
      estimatedHarvest: crop.estimatedHarvest,
      health: crop.health
    });
    setEditingId(crop.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    console.log('Deleting crop:', id);
    if (window.confirm("Are you sure you want to delete this crop?")) {
      deleteCropMutation.mutate(id);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="glass-card rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-foreground">Crop Overview</h2>
          <button 
            className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
            disabled
          >
            Add Crop
          </button>
        </div>
        
        <div className="animate-pulse">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-secondary/30 rounded-2xl p-4 mb-4">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    console.error("Error loading crops:", error);
    return (
      <div className="glass-card rounded-3xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-foreground">Crop Overview</h2>
          <button 
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
          >
            Add Crop
          </button>
        </div>
        
        <div className="text-center py-8">
          <p className="text-muted-foreground">Error loading crops data</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 text-primary hover:underline"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }

  // Helper function to get health color
  const getHealthColor = (health: string) => {
    switch(health.toLowerCase()) {
      case 'excellent': return 'text-green-500';
      case 'good': return 'text-blue-500';
      case 'fair': return 'text-yellow-500';
      case 'poor': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-foreground">Crop Overview</h2>
        <button 
          onClick={() => {
            console.log('Add Crop button clicked');
            setShowForm(!showForm);
            if (showForm) {
              // Reset form when closing
              setFormData({ name: '', status: 'Growing', acres: 0, estimatedHarvest: '', health: 'Good' });
              setEditingId(null);
            }
          }}
          className="bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Crop
        </button>
      </div>

      {/* Form for adding/editing crops */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-secondary/20 rounded-2xl border border-border/30">
          <h3 className="text-lg font-semibold mb-4 text-foreground">
            {editingId ? 'Edit Crop' : 'Add New Crop'}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Crop Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                required
                placeholder="Enter crop name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
              >
                <option value="Growing">Growing</option>
                <option value="Planting">Planting</option>
                <option value="Harvesting">Harvesting</option>
                <option value="Germination">Germination</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Acres *</label>
              <input
                type="number"
                value={formData.acres || ''}
                onChange={(e) => setFormData({...formData, acres: Number(e.target.value)})}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                min="0"
                step="0.1"
                required
                placeholder="0.0"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1 text-foreground">Health</label>
              <select
                value={formData.health}
                onChange={(e) => setFormData({...formData, health: e.target.value})}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
              >
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1 text-foreground">Estimated Harvest *</label>
              <input
                type="text"
                value={formData.estimatedHarvest}
                onChange={(e) => setFormData({...formData, estimatedHarvest: e.target.value})}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                placeholder="e.g., June 2026"
                required
              />
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-6 py-2 rounded-xl hover:opacity-90 transition-opacity font-medium disabled:opacity-50"
              disabled={addCropMutation.isPending || updateCropMutation.isPending}
            >
              {addCropMutation.isPending || updateCropMutation.isPending ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </span>
              ) : (
                editingId ? 'Update Crop' : 'Add Crop'
              )}
            </button>
            
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setFormData({ name: '', status: 'Growing', acres: 0, estimatedHarvest: '', health: 'Good' });
              }}
              className="bg-secondary text-secondary-foreground px-6 py-2 rounded-xl hover:opacity-90 transition-opacity font-medium border border-border"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Crops list */}
      <div className="space-y-4">
        {crops.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground bg-secondary/10 rounded-2xl">
            <Target className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-lg font-medium mb-2">No crops added yet</p>
            <p>Click "Add Crop" to get started with your farming management.</p>
          </div>
        ) : (
          crops.map((crop) => (
            <div 
              key={crop.id} 
              className="bg-gradient-to-br from-white/10 to-white/5 border border-border/20 rounded-2xl p-5 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-secondary/30 p-3 rounded-xl">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">{crop.name}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Ruler className="w-4 h-4" />
                        <span>{crop.acres} acres</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>Harvest: {crop.estimatedHarvest}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span className={getHealthColor(crop.health)}>
                          Health: {crop.health}
                        </span>
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        crop.status === 'Growing' ? 'bg-green-500/20 text-green-500' :
                        crop.status === 'Planting' ? 'bg-blue-500/20 text-blue-500' :
                        crop.status === 'Harvesting' ? 'bg-orange-500/20 text-orange-500' :
                        crop.status === 'Germination' ? 'bg-purple-500/20 text-purple-500' :
                        'bg-gray-500/20 text-gray-500'
                      }`}>
                        {crop.status}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(crop)}
                    className="p-2 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors text-foreground"
                    title="Edit crop"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => handleDelete(crop.id)}
                    className="p-2 rounded-xl bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                    title="Delete crop"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CropOverview;