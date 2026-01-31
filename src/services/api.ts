// src/services/api.ts

// Define TypeScript interfaces for our API responses
export interface Crop {
  id: number;
  name: string;
  status: string;
  acres: number;
  estimatedHarvest: string;
  health: string;
}

export interface Equipment {
  id: number;
  name: string;
  type: string;
  status: 'Operational' | 'In Maintenance' | 'Needs Attention' | 'Out of Service';
  lastMaintenance: string;
  nextMaintenance: string;
  hoursUsed: number;
  fuelLevel: number;
  health: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  purchaseDate?: string;
  warrantyExpiry?: string;
  serialNumber?: string;
}

export interface Product {
  id: number;
  name: string;
  farmerId: number;
  farmerName: string;
  category: string;
  price: number;
  quantity: number;
  unit: string;
  description: string;
  imageUrl: string;
  location: string;
  harvestDate: string;
  quality: 'Premium' | 'Good' | 'Standard';
  available: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  farmerName: string;
  price: number;
  quantity: number;
  unit: string;
  imageUrl: string;
}

export interface Order {
  id: number;
  items: CartItem[];
  totalAmount: number;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  orderDate: string;
  deliveryAddress: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface WeatherData {
  location: string;
  latitude: number;
  longitude: number;
  temperature: number;
  humidity: number;
  condition: string;
  precipitation: number;
  windSpeed: number;
  pressure: number;
  uvIndex: number;
  feelsLike: number;
  visibility: number;
  sunrise: string;
  sunset: string;
}

export interface MarketPrice {
  commodity: string;
  price: number;
  unit: string;
  trend: string;
  changeAmount: number;
}

export interface FarmStats {
  totalAcres: number;
  activeCrops: number;
  totalYield: number;
  revenue: number;
  waterUsage: number;
  efficiency: number;
}

// Water-saving metrics interface
export interface WaterSavingMetrics {
  irrigationEfficiency: number; // Percentage of water used efficiently
  waterUsageToday: number; // Liters used today
  waterSaved: number; // Liters saved compared to baseline
  waterSavingScore: number; // Overall water-saving score (0-100)
  recommendations: string[]; // Water-saving recommendations
  dailyGoal: number; // Target water usage for the day
  achieved: number; // Actual water usage
}

export interface ProfitEstimate {
  cropName: string;
  estimatedQuantity: number; // in kg or quintals
  marketPricePerUnit: number; // per quintal/kg
  estimatedRevenue: number; // total potential revenue
  estimatedCosts: number; // cultivation costs
  estimatedProfit: number; // revenue minus costs
  profitMargin: number; // profit as percentage of revenue
  breakEvenPoint: number; // minimum price to break even
  roi: number; // return on investment percentage
  harvestDate: string; // estimated harvest date
  riskFactors: string[]; // potential risks affecting profit
  recommendations: string[]; // suggestions to maximize profit
}

export interface FarmHealthData {
  weather: WeatherData;
  waterMetrics: WaterSavingMetrics;
  overallHealth: number; // Overall farm health score
}

// Create a class-based API service
class ApiService {
  private baseUrl: string;

  constructor() {
    // Handle browser environment - use window.ENV or default values
    const apiUrl = typeof window !== 'undefined' && (window as any).ENV?.REACT_APP_API_URL;
    this.baseUrl = apiUrl || 'http://localhost:5000/api';
  }

  // Get all crops
  async getCrops(): Promise<Crop[]> {
    try {
      const response = await fetch(`${this.baseUrl}/crops`);
      if (!response.ok) {
        console.error(`Failed to fetch crops: ${response.status} ${response.statusText}`);
        // Return mock data in case of failure
        return [
          { id: 1, name: 'Wheat', status: 'Growing', acres: 15, estimatedHarvest: 'June 2026', health: 'Good' },
          { id: 2, name: 'Rice', status: 'Planting', acres: 10, estimatedHarvest: 'August 2026', health: 'Excellent' },
          { id: 3, name: 'Corn', status: 'Harvesting', acres: 8, estimatedHarvest: 'May 2026', health: 'Fair' },
          { id: 4, name: 'Soybean', status: 'Germination', acres: 12, estimatedHarvest: 'September 2026', health: 'Excellent' }
        ];
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching crops:', error);
      // Return mock data in case of network failure
      return [
        { id: 1, name: 'Wheat', status: 'Growing', acres: 15, estimatedHarvest: 'June 2026', health: 'Good' },
        { id: 2, name: 'Rice', status: 'Planting', acres: 10, estimatedHarvest: 'August 2026', health: 'Excellent' },
        { id: 3, name: 'Corn', status: 'Harvesting', acres: 8, estimatedHarvest: 'May 2026', health: 'Fair' },
        { id: 4, name: 'Soybean', status: 'Germination', acres: 12, estimatedHarvest: 'September 2026', health: 'Excellent' }
      ];
    }
  }

  // Get a specific crop by ID
  async getCrop(id: number): Promise<Crop> {
    try {
      const response = await fetch(`${this.baseUrl}/crops/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch crop: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching crop:', error);
      // Return mock data in case of failure
      return { id, name: 'Unknown Crop', status: 'Unknown', acres: 0, estimatedHarvest: 'Unknown', health: 'Unknown' };
    }
  }

  // Add a new crop
  async addCrop(crop: Omit<Crop, 'id'>): Promise<Crop> {
    try {
      const response = await fetch(`${this.baseUrl}/crops`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(crop),
      });
      if (!response.ok) {
        throw new Error(`Failed to add crop: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error adding crop:', error);
      throw error;
    }
  }

  // Update a crop
  async updateCrop(id: number, crop: Partial<Crop>): Promise<Crop> {
    try {
      const response = await fetch(`${this.baseUrl}/crops/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(crop),
      });
      if (!response.ok) {
        throw new Error(`Failed to update crop: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error updating crop:', error);
      throw error;
    }
  }

  // Delete a crop
  async deleteCrop(id: number): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/crops/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to delete crop: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error deleting crop:', error);
      throw error;
    }
  }

  // Get all equipment
  async getEquipment(): Promise<Equipment[]> {
    try {
      const response = await fetch(`${this.baseUrl}/equipment`);
      if (!response.ok) {
        console.error(`Failed to fetch equipment: ${response.status} ${response.statusText}`);
        // Return mock data in case of failure
        return [
          {
            id: 1,
            name: "John Deere 5075E Tractor",
            type: "Tractor",
            status: "Operational",
            lastMaintenance: "2024-02-15",
            nextMaintenance: "2024-05-15",
            hoursUsed: 420,
            fuelLevel: 75,
            health: "Good"
          },
          {
            id: 2,
            name: "Case IH Magnum 340",
            type: "Tractor", 
            status: "In Maintenance",
            lastMaintenance: "2024-01-20",
            nextMaintenance: "2024-04-20",
            hoursUsed: 680,
            fuelLevel: 30,
            health: "Fair"
          },
          {
            id: 3,
            name: "New Holland T6.140",
            type: "Tractor",
            status: "Operational",
            lastMaintenance: "2024-03-01",
            nextMaintenance: "2024-06-01",
            hoursUsed: 295,
            fuelLevel: 85,
            health: "Excellent"
          },
          {
            id: 4,
            name: "Sprayer Pro 3000",
            type: "Sprayer",
            status: "Needs Attention",
            lastMaintenance: "2023-12-10",
            nextMaintenance: "2024-03-10",
            hoursUsed: 150,
            fuelLevel: 90,
            health: "Poor"
          }
        ];
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching equipment:', error);
      // Return mock data in case of network failure
      return [
        {
          id: 1,
          name: "John Deere 5075E Tractor",
          type: "Tractor",
          status: "Operational",
          lastMaintenance: "2024-02-15",
          nextMaintenance: "2024-05-15",
          hoursUsed: 420,
          fuelLevel: 75,
          health: "Good"
        },
        {
          id: 2,
          name: "Case IH Magnum 340",
          type: "Tractor", 
          status: "In Maintenance",
          lastMaintenance: "2024-01-20",
          nextMaintenance: "2024-04-20",
          hoursUsed: 680,
          fuelLevel: 30,
          health: "Fair"
        },
        {
          id: 3,
          name: "New Holland T6.140",
          type: "Tractor",
          status: "Operational",
          lastMaintenance: "2024-03-01",
          nextMaintenance: "2024-06-01",
          hoursUsed: 295,
          fuelLevel: 85,
          health: "Excellent"
        },
        {
          id: 4,
          name: "Sprayer Pro 3000",
          type: "Sprayer",
          status: "Needs Attention",
          lastMaintenance: "2023-12-10",
          nextMaintenance: "2024-03-10",
          hoursUsed: 150,
          fuelLevel: 90,
          health: "Poor"
        }
      ];
    }
  }

  // Add new equipment
  async addEquipment(equipment: Omit<Equipment, 'id'>): Promise<Equipment> {
    try {
      const response = await fetch(`${this.baseUrl}/equipment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(equipment),
      });
      if (!response.ok) {
        throw new Error(`Failed to add equipment: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error adding equipment:', error);
      throw error;
    }
  }

  // Update equipment
  async updateEquipment(id: number, equipment: Partial<Equipment>): Promise<Equipment> {
    try {
      const response = await fetch(`${this.baseUrl}/equipment/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(equipment),
      });
      if (!response.ok) {
        throw new Error(`Failed to update equipment: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error updating equipment:', error);
      throw error;
    }
  }

  // Delete equipment
  async deleteEquipment(id: number): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/equipment/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to delete equipment: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error deleting equipment:', error);
      throw error;
    }
  }

  // Get all products for marketplace without images
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${this.baseUrl}/products`);
      if (!response.ok) {
        console.error(`Failed to fetch products: ${response.status} ${response.statusText}`);
        // Return mock data without images
        return [
          {
            id: 1,
            name: "Premium Wheat",
            farmerId: 1,
            farmerName: "Ramesh Kumar",
            category: "Grains",
            price: 2200,
            quantity: 100,
            unit: "quintal",
            description: "High-quality wheat grains from fertile Punjab fields",
            imageUrl: "", // No image
            location: "Punjab, India",
            harvestDate: "2024-06-15",
            quality: "Premium",
            available: true,
            rating: 4.8,
            reviews: 42
          },
          {
            id: 2,
            name: "Basmati Rice",
            farmerId: 2,
            farmerName: "Priya Sharma",
            category: "Rice",
            price: 4500,
            quantity: 50,
            unit: "quintal",
            description: "Long-grain aromatic Basmati rice with premium quality",
            imageUrl: "", // No image
            location: "Haryana, India",
            harvestDate: "2024-07-20",
            quality: "Premium",
            available: true,
            rating: 4.9,
            reviews: 28
          },
          {
            id: 3,
            name: "Fresh Potatoes",
            farmerId: 3,
            farmerName: "Rajesh Patel",
            category: "Vegetables",
            price: 1200,
            quantity: 200,
            unit: "quintal",
            description: "Farm-fresh russet potatoes, perfect for cooking",
            imageUrl: "", // No image
            location: "Uttar Pradesh, India",
            harvestDate: "2024-05-30",
            quality: "Good",
            available: true,
            rating: 4.6,
            reviews: 15
          },
          {
            id: 4,
            name: "Organic Tomatoes",
            farmerId: 4,
            farmerName: "Sunita Devi",
            category: "Vegetables",
            price: 2500,
            quantity: 80,
            unit: "quintal",
            description: "Vine-ripened organic tomatoes, pesticide-free",
            imageUrl: "", // No image
            location: "Maharashtra, India",
            harvestDate: "2024-06-05",
            quality: "Premium",
            available: true,
            rating: 4.7,
            reviews: 35
          },
          {
            id: 5,
            name: "Sweet Corn",
            farmerId: 5,
            farmerName: "Manoj Singh",
            category: "Vegetables",
            price: 1800,
            quantity: 120,
            unit: "quintal",
            description: "Fresh sweet corn ears, harvested at peak sweetness",
            imageUrl: "", // No image
            location: "Karnataka, India",
            harvestDate: "2024-06-10",
            quality: "Good",
            available: true,
            rating: 4.5,
            reviews: 22
          },
          {
            id: 6,
            name: "Green Soybeans",
            farmerId: 6,
            farmerName: "Anita Reddy",
            category: "Legumes",
            price: 3200,
            quantity: 90,
            unit: "quintal",
            description: "Fresh green soybeans, high in protein and nutrients",
            imageUrl: "", // No image
            location: "Madhya Pradesh, India",
            harvestDate: "2024-05-25",
            quality: "Premium",
            available: true,
            rating: 4.8,
            reviews: 18
          },
          {
            id: 7,
            name: "Red Chilies",
            farmerId: 7,
            farmerName: "Vijay Kumar",
            category: "Spices",
            price: 8500,
            quantity: 30,
            unit: "quintal",
            description: "Sun-dried red chilies with intense heat and flavor",
            imageUrl: "", // No image
            location: "Andhra Pradesh, India",
            harvestDate: "2024-04-15",
            quality: "Premium",
            available: true,
            rating: 4.9,
            reviews: 31
          },
          {
            id: 8,
            name: "Fresh Onions",
            farmerId: 8,
            farmerName: "Deepak Mehta",
            category: "Vegetables",
            price: 1500,
            quantity: 150,
            unit: "quintal",
            description: "Crisp yellow onions, perfect for cooking and storage",
            imageUrl: "", // No image
            location: "Gujarat, India",
            harvestDate: "2024-05-20",
            quality: "Good",
            available: true,
            rating: 4.4,
            reviews: 27
          },
          {
            id: 9,
            name: "Green Chillies",
            farmerId: 9,
            farmerName: "Kavita Joshi",
            category: "Vegetables",
            price: 3500,
            quantity: 60,
            unit: "quintal",
            description: "Fresh green chillies, mild to medium spice level",
            imageUrl: "", // No image
            location: "Kerala, India",
            harvestDate: "2024-05-18",
            quality: "Good",
            available: true,
            rating: 4.6,
            reviews: 19
          },
          {
            id: 10,
            name: "Lady Finger (Okra)",
            farmerId: 10,
            farmerName: "Ravi Nair",
            category: "Vegetables",
            price: 2800,
            quantity: 75,
            unit: "quintal",
            description: "Fresh tender lady finger, perfect for traditional dishes",
            imageUrl: "", // No image
            location: "Tamil Nadu, India",
            harvestDate: "2024-05-22",
            quality: "Good",
            available: true,
            rating: 4.5,
            reviews: 24
          }
        ];
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching products:', error);
      // Return mock data without images
      return [
        {
          id: 1,
          name: "Premium Wheat",
          farmerId: 1,
          farmerName: "Ramesh Kumar",
          category: "Grains",
          price: 2200,
          quantity: 100,
          unit: "quintal",
          description: "High-quality wheat grains from fertile Punjab fields",
          imageUrl: "",
          location: "Punjab, India",
          harvestDate: "2024-06-15",
          quality: "Premium",
          available: true,
          rating: 4.8,
          reviews: 42
        },
        {
          id: 2,
          name: "Basmati Rice",
          farmerId: 2,
          farmerName: "Priya Sharma",
          category: "Rice",
          price: 4500,
          quantity: 50,
          unit: "quintal",
          description: "Long-grain aromatic Basmati rice with premium quality",
          imageUrl: "",
          location: "Haryana, India",
          harvestDate: "2024-07-20",
          quality: "Premium",
          available: true,
          rating: 4.9,
          reviews: 28
        },
        {
          id: 3,
          name: "Fresh Potatoes",
          farmerId: 3,
          farmerName: "Rajesh Patel",
          category: "Vegetables",
          price: 1200,
          quantity: 200,
          unit: "quintal",
          description: "Farm-fresh russet potatoes, perfect for cooking",
          imageUrl: "",
          location: "Uttar Pradesh, India",
          harvestDate: "2024-05-30",
          quality: "Good",
          available: true,
          rating: 4.6,
          reviews: 15
        },
        {
          id: 4,
          name: "Organic Tomatoes",
          farmerId: 4,
          farmerName: "Sunita Devi",
          category: "Vegetables",
          price: 2500,
          quantity: 80,
          unit: "quintal",
          description: "Vine-ripened organic tomatoes, pesticide-free",
          imageUrl: "",
          location: "Maharashtra, India",
          harvestDate: "2024-06-05",
          quality: "Premium",
          available: true,
          rating: 4.7,
          reviews: 35
        },
        {
          id: 5,
          name: "Sweet Corn",
          farmerId: 5,
          farmerName: "Manoj Singh",
          category: "Vegetables",
          price: 1800,
          quantity: 120,
          unit: "quintal",
          description: "Fresh sweet corn ears, harvested at peak sweetness",
          imageUrl: "",
          location: "Karnataka, India",
          harvestDate: "2024-06-10",
          quality: "Good",
          available: true,
          rating: 4.5,
          reviews: 22
        },
        {
          id: 6,
          name: "Green Soybeans",
          farmerId: 6,
          farmerName: "Anita Reddy",
          category: "Legumes",
          price: 3200,
          quantity: 90,
          unit: "quintal",
          description: "Fresh green soybeans, high in protein and nutrients",
          imageUrl: "",
          location: "Madhya Pradesh, India",
          harvestDate: "2024-05-25",
          quality: "Premium",
          available: true,
          rating: 4.8,
          reviews: 18
        },
        {
          id: 7,
          name: "Red Chilies",
          farmerId: 7,
          farmerName: "Vijay Kumar",
          category: "Spices",
          price: 8500,
          quantity: 30,
          unit: "quintal",
          description: "Sun-dried red chilies with intense heat and flavor",
          imageUrl: "",
          location: "Andhra Pradesh, India",
          harvestDate: "2024-04-15",
          quality: "Premium",
          available: true,
          rating: 4.9,
          reviews: 31
        },
        {
          id: 8,
          name: "Fresh Onions",
          farmerId: 8,
          farmerName: "Deepak Mehta",
          category: "Vegetables",
          price: 1500,
          quantity: 150,
          unit: "quintal",
          description: "Crisp yellow onions, perfect for cooking and storage",
          imageUrl: "",
          location: "Gujarat, India",
          harvestDate: "2024-05-20",
          quality: "Good",
          available: true,
          rating: 4.4,
          reviews: 27
        },
        {
          id: 9,
          name: "Green Chillies",
          farmerId: 9,
          farmerName: "Kavita Joshi",
          category: "Vegetables",
          price: 3500,
          quantity: 60,
          unit: "quintal",
          description: "Fresh green chillies, mild to medium spice level",
          imageUrl: "",
          location: "Kerala, India",
          harvestDate: "2024-05-18",
          quality: "Good",
          available: true,
          rating: 4.6,
          reviews: 19
        },
        {
          id: 10,
          name: "Lady Finger (Okra)",
          farmerId: 10,
          farmerName: "Ravi Nair",
          category: "Vegetables",
          price: 2800,
          quantity: 75,
          unit: "quintal",
          description: "Fresh tender lady finger, perfect for traditional dishes",
          imageUrl: "",
          location: "Tamil Nadu, India",
          harvestDate: "2024-05-22",
          quality: "Good",
          available: true,
          rating: 4.5,
          reviews: 24
        }
      ];
    }
  }

  // Add product to cart
  async addToCart(productId: number, quantity: number): Promise<CartItem> {
    try {
      const response = await fetch(`${this.baseUrl}/cart`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId, quantity }),
      });
      if (!response.ok) {
        throw new Error(`Failed to add to cart: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  }

  // Get cart items
  async getCart(): Promise<CartItem[]> {
    try {
      const response = await fetch(`${this.baseUrl}/cart`);
      if (!response.ok) {
        console.error(`Failed to fetch cart: ${response.status} ${response.statusText}`);
        return [];
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching cart:', error);
      return [];
    }
  }

  // Remove item from cart
  async removeFromCart(itemId: number): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/cart/${itemId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Failed to remove from cart: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  }

  // Create order
  async createOrder(orderData: Omit<Order, 'id' | 'status' | 'orderDate'>): Promise<Order> {
    try {
      const response = await fetch(`${this.baseUrl}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      if (!response.ok) {
        throw new Error(`Failed to create order: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  // Get orders
  async getOrders(): Promise<Order[]> {
    try {
      const response = await fetch(`${this.baseUrl}/orders`);
      if (!response.ok) {
        console.error(`Failed to fetch orders: ${response.status} ${response.statusText}`);
        return [];
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching orders:', error);
      return [];
    }
  }

  // Get weather data
  async getWeather(location?: string): Promise<WeatherData> {
    try {
      const url = location 
        ? `${this.baseUrl}/weather?location=${encodeURIComponent(location)}` 
        : `${this.baseUrl}/weather`;
        
      const response = await fetch(url);
      if (!response.ok) {
        console.error(`Failed to fetch weather: ${response.status} ${response.statusText}`);
        // Return mock weather data in case of failure
        return {
          location: location || 'Delhi, India',
          latitude: 28.6139,
          longitude: 77.2090,
          temperature: 28,
          humidity: 65,
          condition: 'Partly Cloudy',
          precipitation: 5,
          windSpeed: 8,
          pressure: 1013,
          uvIndex: 6,
          feelsLike: 30,
          visibility: 10,
          sunrise: '6:30 AM',
          sunset: '6:45 PM'
        };
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching weather:', error);
      // Return mock weather data in case of network failure
      return {
        location: location || 'Delhi, India',
        latitude: 28.6139,
        longitude: 77.2090,
        temperature: 28,
        humidity: 65,
        condition: 'Partly Cloudy',
        precipitation: 5,
        windSpeed: 8,
        pressure: 1013,
        uvIndex: 6,
        feelsLike: 30,
        visibility: 10,
        sunrise: '6:30 AM',
        sunset: '6:45 PM'
      };
    }
  }

  // Get water-saving metrics
  async getWaterMetrics(): Promise<WaterSavingMetrics> {
    try {
      // In a real app, this would fetch from the backend
      // For now, we'll generate realistic data based on weather and crop needs
      const baseWaterUsage = 1200; // liters per day
      const baseGoal = 1500; // liters per day target
      
      // Calculate efficiency based on weather conditions
      const weatherResponse = await fetch(`${this.baseUrl}/weather`);
      let temperatureFactor = 1.0;
      try {
        const weather = await weatherResponse.json();
        // Higher temperature = higher water need = lower efficiency if not managed properly
        temperatureFactor = weather.temperature > 30 ? 0.8 : weather.temperature > 25 ? 0.9 : 1.0;
      } catch (err) {
        // If weather API fails, use default factor
        temperatureFactor = 1.0;
      }
      
      // Random variance for daily usage
      const variance = 0.9 + Math.random() * 0.2; // 0.9 to 1.1
      const actualUsage = Math.round(baseWaterUsage * variance * temperatureFactor);
      const goal = Math.round(baseGoal * temperatureFactor);
      
      // Calculate water saved based on efficiency improvements
      const waterSaved = Math.max(0, goal - actualUsage);
      
      // Calculate efficiency score (higher is better)
      const efficiencyPercentage = Math.min(100, Math.round(((goal - actualUsage) / goal) * 100));
      
      // Calculate water saving score (0-100)
      const waterSavingScore = Math.max(0, Math.min(100, 70 + (efficiencyPercentage * 0.3)));
      
      // Generate recommendations based on usage
      const recommendations: string[] = [];
      if (actualUsage > goal * 0.9) {
        recommendations.push("Consider drip irrigation to reduce water usage");
      } else {
        recommendations.push("Great job with water conservation!");
      }
      
      if (temperatureFactor < 0.9) {
        recommendations.push("Increase watering during high temperatures");
      } else {
        recommendations.push("Optimize watering schedule for cooler parts of day");
      }
      
      recommendations.push("Monitor soil moisture to avoid over-watering");
      
      return {
        irrigationEfficiency: efficiencyPercentage,
        waterUsageToday: actualUsage,
        waterSaved: waterSaved,
        waterSavingScore: waterSavingScore,
        recommendations: recommendations,
        dailyGoal: goal,
        achieved: actualUsage
      };
    } catch (error) {
      console.error('Error calculating water metrics:', error);
      // Return mock data in case of failure
      return {
        irrigationEfficiency: 75,
        waterUsageToday: 1200,
        waterSaved: 300,
        waterSavingScore: 80,
        recommendations: ["Optimize watering schedule", "Monitor soil moisture"],
        dailyGoal: 1500,
        achieved: 1200
      };
    }
  }

  // Get farm health data (combines weather and water metrics)
  async getFarmHealth(): Promise<FarmHealthData> {
    try {
      const [weather, waterMetrics] = await Promise.all([
        this.getWeather(),
        this.getWaterMetrics()
      ]);

      // Calculate overall health based on multiple factors
      const weatherFactor = weather.humidity > 30 && weather.humidity < 80 ? 1 : 0.8;
      const waterFactor = waterMetrics.waterSavingScore > 70 ? 1 : 0.8;
      const tempFactor = weather.temperature > 15 && weather.temperature < 35 ? 1 : 0.7;
      
      const overallHealth = Math.min(100, Math.round(
        (weatherFactor + waterFactor + tempFactor) / 3 * 100
      ));

      return {
        weather,
        waterMetrics,
        overallHealth
      };
    } catch (error) {
      console.error('Error getting farm health:', error);
      // Return mock data in case of failure
      return {
        weather: {
          location: 'Delhi, India',
          latitude: 28.6139,
          longitude: 77.2090,
          temperature: 28,
          humidity: 65,
          condition: 'Partly Cloudy',
          precipitation: 5,
          windSpeed: 8,
          pressure: 1013,
          uvIndex: 6,
          feelsLike: 30,
          visibility: 10,
          sunrise: '6:30 AM',
          sunset: '6:45 PM'
        },
        waterMetrics: {
          irrigationEfficiency: 75,
          waterUsageToday: 1200,
          waterSaved: 300,
          waterSavingScore: 80,
          recommendations: ["Optimize watering schedule", "Monitor soil moisture"],
          dailyGoal: 1500,
          achieved: 1200
        },
        overallHealth: 85
      };
    }
  }

  // Calculate profit estimate for a specific crop
  async calculateProfitEstimate(cropId: number): Promise<ProfitEstimate> {
    try {
      // Get crop details
      const crop = await this.getCrop(cropId);
      
      // Get market prices
      const marketPrices = await this.getMarketPrices();
      
      // Find the market price for this crop
      const marketPrice = marketPrices.find(price => 
        price.commodity.toLowerCase() === crop.name.toLowerCase()
      );
      
      // Base values for calculation
      const baseYieldPerAcre = 20; // quintals per acre (varies by crop type)
      const cultivationCostPerAcre = 15000; // rupees per acre
      const harvestingCostPerQuintal = 200; // rupees per quintal
      
      // Adjust for crop type
      const cropYieldFactor = {
        'wheat': 1.0,
        'rice': 1.2,
        'corn': 0.9,
        'soybean': 0.8,
        'cotton': 0.5,
        'sugarcane': 1.5,
        'barley': 0.8,
        'oats': 0.7
      }[crop.name.toLowerCase()] || 1.0;
      
      // Calculate estimated yield
      const estimatedYield = crop.acres * baseYieldPerAcre * cropYieldFactor;
      
      // Calculate costs
      const cultivationCosts = crop.acres * cultivationCostPerAcre;
      const harvestingCosts = estimatedYield * harvestingCostPerQuintal;
      const totalCosts = cultivationCosts + harvestingCosts;
      
      // Use market price or default if not found
      const pricePerQuintal = marketPrice ? marketPrice.price : 2200;
      
      // Calculate revenue
      const estimatedRevenue = estimatedYield * pricePerQuintal;
      
      // Calculate profit
      const estimatedProfit = estimatedRevenue - totalCosts;
      const profitMargin = estimatedRevenue > 0 ? (estimatedProfit / estimatedRevenue) * 100 : 0;
      const roi = (estimatedProfit / totalCosts) * 100;
      const breakEvenPrice = totalCosts / estimatedYield;
      
      // Risk factors based on crop and market conditions
      const riskFactors: string[] = [];
      if (crop.health !== 'Excellent') {
        riskFactors.push(`Crop health is ${crop.health.toLowerCase()} - may affect yield`);
      }
      
      if (marketPrice && marketPrice.trend.startsWith('-')) {
        riskFactors.push(`Market prices declining - potential revenue reduction`);
      }
      
      if (crop.status === 'Harvesting') {
        riskFactors.push(`Weather conditions critical during harvest period`);
      }
      
      // Recommendations to maximize profit
      const recommendations: string[] = [];
      if (marketPrice && marketPrice.trend.startsWith('+')) {
        recommendations.push("Market prices rising - consider holding for better returns");
      } else {
        recommendations.push("Monitor market trends for optimal selling time");
      }
      
      if (crop.health !== 'Excellent') {
        recommendations.push("Address crop health issues to maximize yield");
      }
      
      recommendations.push("Consider diversifying sales channels to maximize returns");
      
      return {
        cropName: crop.name,
        estimatedQuantity: Math.round(estimatedYield * 100) / 100, // Round to 2 decimal places
        marketPricePerUnit: pricePerQuintal,
        estimatedRevenue: Math.round(estimatedRevenue),
        estimatedCosts: Math.round(totalCosts),
        estimatedProfit: Math.round(estimatedProfit),
        profitMargin: Math.round(profitMargin * 100) / 100, // Round to 2 decimal places
        breakEvenPoint: Math.round(breakEvenPrice * 100) / 100, // Round to 2 decimal places
        roi: Math.round(roi * 100) / 100, // Round to 2 decimal places
        harvestDate: crop.estimatedHarvest,
        riskFactors,
        recommendations
      };
    } catch (error) {
      console.error('Error calculating profit estimate:', error);
      // Return mock data in case of failure
      return {
        cropName: 'Unknown Crop',
        estimatedQuantity: 300,
        marketPricePerUnit: 2200,
        estimatedRevenue: 660000,
        estimatedCosts: 220000,
        estimatedProfit: 440000,
        profitMargin: 66.67,
        breakEvenPoint: 733.33,
        roi: 200,
        harvestDate: 'June 2026',
        riskFactors: ['Market price volatility', 'Weather conditions'],
        recommendations: ['Monitor market trends', 'Optimize harvest timing']
      };
    }
  }

  // Get profit estimates for all crops
  async getAllProfitEstimates(): Promise<ProfitEstimate[]> {
    try {
      const crops = await this.getCrops();
      const promises = crops.map(crop => this.calculateProfitEstimate(crop.id));
      return Promise.all(promises);
    } catch (error) {
      console.error('Error getting all profit estimates:', error);
      // Return mock data in case of failure
      return [
        {
          cropName: 'Wheat',
          estimatedQuantity: 300,
          marketPricePerUnit: 2200,
          estimatedRevenue: 660000,
          estimatedCosts: 220000,
          estimatedProfit: 440000,
          profitMargin: 66.67,
          breakEvenPoint: 733.33,
          roi: 200,
          harvestDate: 'June 2026',
          riskFactors: ['Market price volatility'],
          recommendations: ['Monitor market trends']
        }
      ];
    }
  }

  // Get market prices
  async getMarketPrices(): Promise<MarketPrice[]> {
    try {
      const response = await fetch(`${this.baseUrl}/market-prices`);
      if (!response.ok) {
        console.error(`Failed to fetch market prices: ${response.status} ${response.statusText}`);
        // Return mock data in case of failure
        return [
          { commodity: 'Wheat', price: 2200, unit: 'per quintal', trend: '+1.2%', changeAmount: 26 },
          { commodity: 'Rice', price: 1800, unit: 'per quintal', trend: '-0.5%', changeAmount: -9 },
          { commodity: 'Corn', price: 1900, unit: 'per quintal', trend: '+0.8%', changeAmount: 15 },
          { commodity: 'Soybean', price: 4100, unit: 'per quintal', trend: '+2.1%', changeAmount: 84 },
          { commodity: 'Cotton', price: 7200, unit: 'per quintal', trend: '-1.3%', changeAmount: -95 },
          { commodity: 'Mustard', price: 5500, unit: 'per quintal', trend: '+0.5%', changeAmount: 27 }
        ];
      }
      return response.json();
    } catch (error) {
      console.error('Network error fetching market prices:', error);
      // Return mock data in case of network failure
      return [
        { commodity: 'Wheat', price: 2200, unit: 'per quintal', trend: '+1.2%', changeAmount: 26 },
        { commodity: 'Rice', price: 1800, unit: 'per quintal', trend: '-0.5%', changeAmount: -9 },
        { commodity: 'Corn', price: 1900, unit: 'per quintal', trend: '+0.8%', changeAmount: 15 },
        { commodity: 'Soybean', price: 4100, unit: 'per quintal', trend: '+2.1%', changeAmount: 84 },
        { commodity: 'Cotton', price: 7200, unit: 'per quintal', trend: '-1.3%', changeAmount: -95 },
        { commodity: 'Mustard', price: 5500, unit: 'per quintal', trend: '+0.5%', changeAmount: 27 }
      ];
    }
  }

  // Get farm statistics
  async getStats(): Promise<FarmStats> {
    try {
      const response = await fetch(`${this.baseUrl}/stats`);
      if (!response.ok) {
        throw new Error(`Failed to fetch farm statistics: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching farm stats:', error);
      // Return mock data in case of failure
      return {
        totalAcres: 45,
        activeCrops: 4,
        totalYield: 142,
        revenue: 180000,
        waterUsage: 2450,
        efficiency: 88
      };
    }
  }

  // Health check
  async healthCheck(): Promise<{ status: string; timestamp: string; uptime: number }> {
    try {
      const response = await fetch(`${this.baseUrl}/health`);
      if (!response.ok) {
        throw new Error(`Health check failed: ${response.status} ${response.statusText}`);
      }
      return response.json();
    } catch (error) {
      console.error('Health check error:', error);
      throw error;
    }
  }
}

// Export as a singleton instance
const apiService = new ApiService();
export { apiService };
export default apiService;