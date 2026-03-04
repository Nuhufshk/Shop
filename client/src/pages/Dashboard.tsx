import { useInventoryStore } from '@/hooks/useInventoryStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, TrendingUp, Package, ShoppingCart } from 'lucide-react';
import { useLocation } from 'wouter';
import { useEffect } from 'react';

/**
 * Dashboard Component
 * Design: Modern Business Dashboard
 * - Displays key metrics: total products, today's sales, low stock warnings
 * - Card-based layout with subtle shadows
 * - Teal (#0F766E) primary color with amber (#F59E0B) accents
 * - Quick action buttons for navigation
 */
export default function Dashboard() {
  const { products, getTotalSalesToday, getLowStockProducts, getTodaysSales, isLoaded } = useInventoryStore();
  const [, setLocation] = useLocation();

  const totalSalesToday = getTotalSalesToday();
  const lowStockProducts = getLowStockProducts(5);
  const todaysSales = getTodaysSales();

  // Show loading state while data is being loaded from localStorage
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading inventory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Background Image */}
      <div
        className="relative h-48 bg-cover bg-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663391080286/dq9ntTk8WDF4Lr8YjNohRt/dashboard-hero-bg-9d8nFtGgqt89KKfMeHoRcZ.webp)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent"></div>
        <div className="relative h-full flex flex-col justify-center px-6 md:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Inventory Dashboard</h1>
          <p className="text-white/90 text-lg">Manage your products and track sales in real-time</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Products Card */}
          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Total Products</p>
                <p className="text-3xl font-bold text-foreground">{products.length}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Package className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          {/* Today's Sales Card */}
          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Today's Sales</p>
                <p className="text-3xl font-bold text-foreground">
                  ${totalSalesToday.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{todaysSales.length} transactions</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <ShoppingCart className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          {/* Low Stock Products Card */}
          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Low Stock Items</p>
                <p className="text-3xl font-bold text-foreground">{lowStockProducts.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Below 5 units</p>
              </div>
              <div className="p-3 bg-destructive/10 rounded-lg">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </Card>

          {/* Total Inventory Value Card */}
          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Inventory Value</p>
                <p className="text-3xl font-bold text-foreground">
                  ${(products.reduce((sum, p) => sum + p.price * p.quantity, 0)).toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Low Stock Alert */}
        {lowStockProducts.length > 0 && (
          <Card className="mb-8 border-l-4 border-l-destructive bg-destructive/5 p-6">
            <div className="flex items-start gap-4">
              <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-2">Low Stock Warning</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {lowStockProducts.length} product{lowStockProducts.length !== 1 ? 's' : ''} have low stock levels:
                </p>
                <div className="flex flex-wrap gap-2">
                  {lowStockProducts.map(product => (
                    <span key={product.id} className="low-stock-badge">
                      {product.name} ({product.quantity} left)
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button
            onClick={() => setLocation('/products')}
            className="h-12 text-base font-semibold bg-primary hover:bg-primary/90 text-white rounded-lg action-button"
          >
            <Package className="w-5 h-5 mr-2" />
            Manage Products
          </Button>
          <Button
            onClick={() => setLocation('/sales')}
            className="h-12 text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg action-button"
          >
            <ShoppingCart className="w-5 h-5 mr-2" />
            Record Sale
          </Button>
          <Button
            onClick={() => setLocation('/history')}
            className="h-12 text-base font-semibold bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-lg action-button"
          >
            <TrendingUp className="w-5 h-5 mr-2" />
            View History
          </Button>
        </div>

        {/* Empty State */}
        {products.length === 0 && (
          <div className="mt-12 text-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663391080286/dq9ntTk8WDF4Lr8YjNohRt/empty-state-illustration-5s8FvGC8BNUex36tt9crcw.webp"
              alt="Empty inventory"
              className="w-64 h-64 mx-auto mb-6 opacity-80"
            />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Products Yet</h3>
            <p className="text-muted-foreground mb-6">
              Start by adding your first product to begin tracking inventory
            </p>
            <Button
              onClick={() => setLocation('/products')}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Add Your First Product
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
