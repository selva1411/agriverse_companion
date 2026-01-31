import { useState } from "react";
import { Tractor, Wrench, Fuel, Calendar, AlertTriangle, CheckCircle, Settings, Battery, Zap, Plus, X } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiService, { Equipment } from "@/services/api";

const EquipmentHubPage = () => {
  const queryClient = useQueryClient();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Omit<Equipment, 'id'>>({
    name: '',
    type: 'Tractor',
    status: 'Operational',
    lastMaintenance: new Date().toISOString().split('T')[0],
    nextMaintenance: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hoursUsed: 0,
    fuelLevel: 100,
    health: 'Good',
    purchaseDate: new Date().toISOString().split('T')[0],
    serialNumber: ''
  });

  // Fetch equipment with error handling
  const { 
    data: equipment = [], 
    isLoading, 
    isError,
    error 
  } = useQuery<Equipment[], Error>({
    queryKey: ['equipment'],
    queryFn: apiService.getEquipment,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Mutations
  const addEquipmentMutation = useMutation({
    mutationFn: (newEquipment: Omit<Equipment, 'id'>) => apiService.addEquipment(newEquipment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
      setShowAddForm(false);
      setFormData({
        name: '',
        type: 'Tractor',
        status: 'Operational',
        lastMaintenance: new Date().toISOString().split('T')[0],
        nextMaintenance: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        hoursUsed: 0,
        fuelLevel: 100,
        health: 'Good',
        purchaseDate: new Date().toISOString().split('T')[0],
        serialNumber: ''
      });
    },
    onError: (error) => {
      console.error('Error adding equipment:', error);
      alert('Failed to add equipment. Please try again.');
    }
  });

  const deleteEquipmentMutation = useMutation({
    mutationFn: (id: number) => apiService.deleteEquipment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
    },
    onError: (error) => {
      console.error('Error deleting equipment:', error);
      alert('Failed to delete equipment. Please try again.');
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addEquipmentMutation.mutate(formData);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this equipment?")) {
      deleteEquipmentMutation.mutate(id);
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
        <div className="h-64 bg-gray-200 rounded-xl"></div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">Unable to Load Equipment Data</h2>
        <p className="text-muted-foreground mb-4">{error?.message || 'Please check your connection and try again'}</p>
        <button 
          onClick={() => window.location.reload()}
          className="bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          Reload Page
        </button>
      </div>
    );
  }

  // Calculate statistics
  const totalEquipment = equipment.length;
  const operationalCount = equipment.filter(e => e.status === 'Operational').length;
  const maintenanceCount = equipment.filter(e => e.status === 'In Maintenance').length;
  const attentionCount = equipment.filter(e => e.status === 'Needs Attention').length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1">
            Equipment Hub 🚜
          </h2>
          <p className="text-muted-foreground">Manage and monitor your farm equipment</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Equipment</span>
        </button>
      </div>

      {/* Add Equipment Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-2xl p-6 w-full max-w-2xl border border-border max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground">Add New Equipment</h3>
              <button 
                onClick={() => setShowAddForm(false)}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Equipment Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                    required
                    placeholder="e.g., John Deere 5075E"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Equipment Type *</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                    required
                  >
                    <option value="Tractor">Tractor</option>
                    <option value="Sprayer">Sprayer</option>
                    <option value="Combine Harvester">Combine Harvester</option>
                    <option value="Seeder">Seeder</option>
                    <option value="Plough">Plough</option>
                    <option value="Cultivator">Cultivator</option>
                    <option value="Irrigation System">Irrigation System</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as any})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                  >
                    <option value="Operational">Operational</option>
                    <option value="In Maintenance">In Maintenance</option>
                    <option value="Needs Attention">Needs Attention</option>
                    <option value="Out of Service">Out of Service</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Health</label>
                  <select
                    value={formData.health}
                    onChange={(e) => setFormData({...formData, health: e.target.value as any})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                  >
                    <option value="Excellent">Excellent</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                    <option value="Poor">Poor</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Hours Used</label>
                  <input
                    type="number"
                    value={formData.hoursUsed}
                    onChange={(e) => setFormData({...formData, hoursUsed: Number(e.target.value)})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                    min="0"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Fuel Level (%)</label>
                  <input
                    type="number"
                    value={formData.fuelLevel}
                    onChange={(e) => setFormData({...formData, fuelLevel: Number(e.target.value)})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                    min="0"
                    max="100"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Last Maintenance</label>
                  <input
                    type="date"
                    value={formData.lastMaintenance}
                    onChange={(e) => setFormData({...formData, lastMaintenance: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Next Maintenance</label>
                  <input
                    type="date"
                    value={formData.nextMaintenance}
                    onChange={(e) => setFormData({...formData, nextMaintenance: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Purchase Date</label>
                  <input
                    type="date"
                    value={formData.purchaseDate || ''}
                    onChange={(e) => setFormData({...formData, purchaseDate: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2 text-foreground">Serial Number</label>
                  <input
                    type="text"
                    value={formData.serialNumber || ''}
                    onChange={(e) => setFormData({...formData, serialNumber: e.target.value})}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none"
                    placeholder="Optional"
                  />
                </div>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-xl hover:opacity-90 transition-opacity font-medium disabled:opacity-50"
                  disabled={addEquipmentMutation.isPending}
                >
                  {addEquipmentMutation.isPending ? 'Adding...' : 'Add Equipment'}
                </button>
                
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl hover:opacity-90 transition-opacity"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Equipment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="p-4 text-center">
          <Tractor className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">{totalEquipment}</p>
          <p className="text-sm text-muted-foreground">Total Equipment</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">{operationalCount}</p>
          <p className="text-sm text-muted-foreground">Operational</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <Wrench className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">{maintenanceCount}</p>
          <p className="text-sm text-muted-foreground">In Maintenance</p>
        </GlassCard>
        
        <GlassCard className="p-4 text-center">
          <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-foreground">{attentionCount}</p>
          <p className="text-sm text-muted-foreground">Needs Attention</p>
        </GlassCard>
      </div>

      {/* Equipment Status */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-4">Equipment Status</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {equipment.map((item) => (
            <GlassCard key={item.id} className="p-5 relative">
              <button
                onClick={() => handleDelete(item.id)}
                className="absolute top-3 right-3 p-1 rounded-lg hover:bg-red-500/20 text-red-500 transition-colors"
                title="Delete equipment"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{item.name}</h4>
                  <p className="text-sm text-muted-foreground">{item.type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${
                    item.status === 'Operational' ? 'bg-green-500' :
                    item.status === 'In Maintenance' ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}></span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.health === 'Excellent' ? 'bg-green-100 dark:bg-green-950/30 text-green-800 dark:text-green-200' :
                    item.health === 'Good' ? 'bg-blue-100 dark:bg-blue-950/30 text-blue-800 dark:text-blue-200' :
                    item.health === 'Fair' ? 'bg-yellow-100 dark:bg-yellow-950/30 text-yellow-800 dark:text-yellow-200' :
                    'bg-red-100 dark:bg-red-950/30 text-red-800 dark:text-red-200'
                  }`}>
                    {item.health}
                  </span>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Hours Used</p>
                      <p className="font-medium text-foreground">{item.hoursUsed} hrs</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Fuel Level</p>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-secondary rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              item.fuelLevel > 50 ? 'bg-green-500' :
                              item.fuelLevel > 25 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${item.fuelLevel}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-foreground">{item.fuelLevel}%</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm pt-3 border-t border-border">
                  <div>
                    <p className="text-muted-foreground">Last Maintenance</p>
                    <p className="font-medium text-foreground">{item.lastMaintenance}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground">Next Maintenance</p>
                    <p className="font-medium text-foreground">{item.nextMaintenance}</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
        
        {equipment.length === 0 && (
          <div className="text-center py-12 bg-secondary/20 rounded-2xl border border-border/20">
            <Tractor className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <p className="text-lg font-medium text-foreground mb-2">No equipment added yet</p>
            <p className="text-muted-foreground mb-4">Click "Add Equipment" to start managing your farm equipment</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2 mx-auto"
            >
              <Plus className="w-4 h-4" />
              Add Your First Equipment
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default EquipmentHubPage;