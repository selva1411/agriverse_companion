import { useState, useEffect } from "react";
import { ShoppingCart, Search, Filter, Star, ShoppingCart as CartIcon, X, Plus, Minus, Truck, Award, Package, MapPin, Calendar, User, RefreshCw, Store, Tag } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiService, { Product, CartItem } from "@/services/api";
import GlassCard from "@/components/GlassCard";

const MarketplacePage = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  // Fetch products with enhanced error handling
  const { 
    data: products = [], 
    isLoading, 
    isError,
    error,
    refetch
  } = useQuery<Product[], Error>({
    queryKey: ['products'],
    queryFn: apiService.getProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    retryDelay: 1000
  });

  // Fetch cart items
  const { data: cartData = [], refetch: refetchCart } = useQuery<CartItem[], Error>({
    queryKey: ['cart'],
    queryFn: apiService.getCart,
    staleTime: 1 * 60 * 1000, // 1 minute
    enabled: showCart
  });

  // Mutations with enhanced error handling
  const addToCartMutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) => 
      apiService.addToCart(productId, quantity),
    onSuccess: (newItem) => {
      setCartItems(prev => [...prev, newItem]);
      refetchCart();
      console.log('Item added to cart successfully');
    },
    onError: (error) => {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart. Please try again.');
    }
  });

  const removeFromCartMutation = useMutation({
    mutationFn: (itemId: number) => apiService.removeFromCart(itemId),
    onSuccess: () => {
      refetchCart();
      console.log('Item removed from cart successfully');
    },
    onError: (error) => {
      console.error('Error removing from cart:', error);
      alert('Failed to remove item from cart. Please try again.');
    }
  });

  // Initialize cart items and quantities
  useEffect(() => {
    setCartItems(cartData);
    // Initialize quantities for each product
    const initialQuantities: Record<number, number> = {};
    products.forEach(product => {
      initialQuantities[product.id] = 1;
    });
    setQuantities(initialQuantities);
  }, [cartData, products]);

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    
    return matchesSearch && matchesCategory && product.available;
  });

  // Get unique categories
  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

  // Calculate cart total
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Format currency
  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Handle add to cart
  const handleAddToCart = (productId: number) => {
    const quantity = quantities[productId] || 1;
    addToCartMutation.mutate({ productId, quantity });
  };

  // Handle remove from cart
  const handleRemoveFromCart = (itemId: number) => {
    removeFromCartMutation.mutate(itemId);
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  // Handle quantity change
  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= 1000) {
      setQuantities(prev => ({
        ...prev,
        [productId]: newQuantity
      }));
    }
  };

  // Loading state with skeleton
  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-10 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-2xl p-6 border border-white/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
            <div className="h-12 bg-gray-200 rounded"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-secondary/20 rounded-2xl p-6 border border-border/20">
              <div className="space-y-4">
                <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state with retry
  if (isError) {
    return (
      <div className="text-center py-16 bg-secondary/20 rounded-2xl border border-border/20">
        <X className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-foreground mb-2">Unable to Load Marketplace</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          {error?.message || 'There was a problem loading the products. Please check your connection.'}
        </p>
        <button 
          onClick={() => refetch()}
          className="bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors font-medium flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-5 h-5" />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-1 flex items-center gap-3">
            <Store className="w-8 h-8 text-primary" />
            Farm Marketplace
          </h2>
          <p className="text-muted-foreground">Buy fresh produce directly from farmers</p>
        </div>
        
        {/* Cart Button */}
        <button 
          onClick={() => setShowCart(true)}
          className="relative px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center gap-2 shadow-lg hover:shadow-xl"
        >
          <CartIcon className="w-5 h-5" />
          <span>Cart ({cartItems.length})</span>
          {cartTotal > 0 && (
            <span className="text-xs bg-white/20 px-2 py-1 rounded-full font-medium">
              {formatCurrency(cartTotal)}
            </span>
          )}
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-teal-500/10 rounded-2xl p-6 border border-white/20 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Search products, farmers, categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background/80 text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none backdrop-blur-sm"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background/80 text-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none appearance-none backdrop-blur-sm"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center justify-center shadow-inner">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{filteredProducts.length}</div>
              <div className="text-sm text-muted-foreground">Products Found</div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-secondary/20 rounded-2xl border border-border/20">
          <Search className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
          <p className="text-muted-foreground mb-4">Try adjusting your search or filter criteria</p>
          {(searchTerm || selectedCategory !== "All") && (
            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="text-primary hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <GlassCard key={product.id} className="p-6 hover:scale-[1.02] transition-all duration-300 hover:shadow-2xl border border-border/30">
              {/* Product Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-bold text-xl text-foreground mb-1">{product.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <User className="w-4 h-4" />
                    <span>by {product.farmerName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.quality === 'Premium' ? 'bg-yellow-500/20 text-yellow-600' :
                      product.quality === 'Good' ? 'bg-green-500/20 text-green-600' :
                      'bg-blue-500/20 text-blue-600'
                    }`}>
                      {product.quality} Quality
                    </span>
                    {product.rating >= 4.5 && (
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-600 flex items-center gap-1">
                        <Award className="w-3 h-3" />
                        Top Rated
                      </span>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Product Details */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-green-500">{formatCurrency(product.price)}</div>
                    <div className="text-sm text-muted-foreground">per {product.unit}</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{product.location}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <Calendar className="w-3 h-3" />
                      <span>Harvest: {product.harvestDate}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground">{product.description}</p>
                
                <div className="flex items-center justify-between pt-2 border-t border-border/20">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">
                      {product.quantity} {product.unit} available
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="text-sm font-medium text-foreground">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>
                  </div>
                </div>
                
                {/* Action Section */}
                <div className="flex items-center justify-between pt-3">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() => handleQuantityChange(product.id, quantities[product.id] - 1)}
                        disabled={quantities[product.id] <= 1}
                        className="p-1.5 rounded-l-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3 py-1 text-sm font-medium w-12 text-center">
                        {quantities[product.id]}
                      </span>
                      <button
                        onClick={() => handleQuantityChange(product.id, quantities[product.id] + 1)}
                        disabled={quantities[product.id] >= product.quantity}
                        className="p-1.5 rounded-r-lg hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product.id)}
                    disabled={addToCartMutation.isPending}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium disabled:opacity-50 flex items-center gap-2 shadow hover:shadow-md"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-2xl p-6 w-full max-w-2xl border border-border max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                <CartIcon className="w-5 h-5 text-primary" />
                Your Shopping Cart ({cartItems.length})
              </h3>
              <button 
                onClick={() => setShowCart(false)}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-lg font-medium text-foreground mb-2">Your cart is empty</p>
                <p className="text-muted-foreground mb-6">Add some fresh products from our farmers</p>
                <button
                  onClick={() => setShowCart(false)}
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-xl hover:bg-primary/90 transition-colors"
                >
                  Browse Products
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-secondary/20 rounded-xl border border-border/20 hover:bg-secondary/30 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground text-lg">{item.productName}</h4>
                        <p className="text-sm text-muted-foreground mb-2">by {item.farmerName}</p>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground">{item.quantity} × {formatCurrency(item.price)}</span>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="text-sm text-muted-foreground">4.7</span>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-green-500 mt-2">
                          {formatCurrency(item.price * item.quantity)}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-3">
                        <div className="flex items-center gap-2 bg-background rounded-lg border border-border">
                          <button className="p-1.5 rounded-l-lg hover:bg-secondary">
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 text-sm font-medium w-10 text-center">{item.quantity}</span>
                          <button className="p-1.5 rounded-r-lg hover:bg-secondary">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button 
                          onClick={() => handleRemoveFromCart(item.id)}
                          className="p-2 rounded-lg hover:bg-red-500/20 text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-lg font-medium text-foreground">Total Amount:</span>
                    <span className="text-3xl font-bold text-green-500">{formatCurrency(cartTotal)}</span>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="flex-1 bg-primary text-primary-foreground px-4 py-3 rounded-xl hover:bg-primary/90 transition-colors font-medium flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                      <Truck className="w-5 h-5" />
                      Proceed to Checkout
                    </button>
                    
                    <button
                      onClick={() => setShowCart(false)}
                      className="px-4 py-3 bg-secondary text-secondary-foreground rounded-xl hover:bg-secondary/80 transition-colors font-medium"
                    >
                      Continue Shopping
                    </button>
                  </div>
                  
                  <div className="mt-4 text-center text-sm text-muted-foreground">
                    <p>🔒 Secure checkout • Free shipping on orders over ₹5000</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketplacePage;