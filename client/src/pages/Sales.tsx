import { useState } from 'react';
import { useInventoryStore } from '@/hooks/useInventoryStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { ArrowLeft, ShoppingCart, CheckCircle } from 'lucide-react';
import { useLocation } from 'wouter';
import { toast } from 'sonner';

/**
 * Sales Recording Component
 * Design: Modern Business Dashboard
 * - Quick sale recording with product selection
 * - Real-time stock updates
 * - Success feedback with celebration animation
 */
export default function Sales() {
  const { products, recordSale, getTotalSalesToday } = useInventoryStore();
  const [, setLocation] = useLocation();
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [quantity, setQuantity] = useState('1');
  const [lastSaleSuccess, setLastSaleSuccess] = useState(false);

  const selectedProduct = products.find(p => p.id === selectedProductId);
  const totalAmount = selectedProduct ? selectedProduct.price * parseInt(quantity, 10) : 0;
  const todaysSalesTotal = getTotalSalesToday();

  const handleRecordSale = () => {
    if (!selectedProductId) {
      toast.error('Please select a product');
      return;
    }

    const qty = parseInt(quantity, 10);

    if (isNaN(qty) || qty < 1) {
      toast.error('Quantity must be a positive number');
      return;
    }

    if (!selectedProduct) {
      toast.error('Product not found');
      return;
    }

    if (qty > selectedProduct.quantity) {
      toast.error(`Insufficient stock. Available: ${selectedProduct.quantity} units`);
      return;
    }

    try {
      recordSale(selectedProductId, qty);
      setLastSaleSuccess(true);
      toast.success(`Sale recorded! ${qty}x ${selectedProduct.name} - $${totalAmount.toFixed(2)}`);

      // Reset form
      setTimeout(() => {
        setSelectedProductId('');
        setQuantity('1');
        setLastSaleSuccess(false);
      }, 2000);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('Failed to record sale');
      }
    }
  };

  const availableProducts = products.filter(p => p.quantity > 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation('/')}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Record Sale</h1>
            <p className="text-sm text-muted-foreground">Quickly record a sale transaction</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sales Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <div className="space-y-6">
                {/* Product Selection */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-3">Select Product</label>
                  {availableProducts.length === 0 ? (
                    <div className="p-4 bg-muted/50 rounded-lg text-center">
                      <p className="text-muted-foreground mb-3">No products available in stock</p>
                      <Button
                        onClick={() => setLocation('/products')}
                        className="bg-primary hover:bg-primary/90 text-white"
                      >
                        Add Products
                      </Button>
                    </div>
                  ) : (
                    <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                      <SelectTrigger className="bg-input text-foreground border-border">
                        <SelectValue placeholder="Choose a product..." />
                      </SelectTrigger>
                      <SelectContent>
                        {availableProducts.map(product => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} - ${product.price.toFixed(2)} ({product.quantity} in stock)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>

                {/* Quantity Input */}
                {selectedProduct && (
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-3">Quantity</label>
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        min="1"
                        max={selectedProduct.quantity}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="bg-input text-foreground border-border"
                      />
                      <Button
                        variant="outline"
                        onClick={() => setQuantity('1')}
                        className="text-muted-foreground"
                      >
                        Reset
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Available: {selectedProduct.quantity} units
                    </p>
                  </div>
                )}

                {/* Product Details */}
                {selectedProduct && (
                  <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Unit Price:</span>
                      <span className="font-mono font-semibold text-foreground">
                        ${selectedProduct.price.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Quantity:</span>
                      <span className="font-mono font-semibold text-foreground">
                        {quantity}
                      </span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between items-center">
                      <span className="text-sm font-semibold text-foreground">Total Amount:</span>
                      <span className="text-2xl font-bold text-accent">
                        ${totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Record Sale Button */}
                <Button
                  onClick={handleRecordSale}
                  disabled={!selectedProduct || parseInt(quantity, 10) <= 0}
                  className="w-full h-12 text-base font-semibold bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg action-button"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Record Sale
                </Button>

                {/* Success Feedback */}
                {lastSaleSuccess && (
                  <div className="flex items-center justify-center gap-2 p-4 bg-green-50 border border-green-200 rounded-lg animate-in fade-in">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-medium text-green-700">Sale recorded successfully!</span>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div className="space-y-6">
            {/* Today's Sales Summary */}
            <Card className="metric-card">
              <h3 className="text-lg font-semibold text-foreground mb-4">Today's Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Sales:</span>
                  <span className="font-mono font-bold text-accent text-lg">
                    ${todaysSalesTotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Products Available:</span>
                  <span className="font-mono font-semibold text-foreground">
                    {availableProducts.length}
                  </span>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="metric-card">
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Total Products</p>
                  <p className="text-2xl font-bold text-primary">{products.length}</p>
                </div>
                <div className="p-3 bg-accent/10 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">In Stock</p>
                  <p className="text-2xl font-bold text-accent">{availableProducts.length}</p>
                </div>
              </div>
            </Card>

            {/* Help Text */}
            <Card className="p-4 bg-blue-50 border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">Tips</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Select a product from the list</li>
                <li>• Enter the quantity sold</li>
                <li>• Review the total amount</li>
                <li>• Click Record Sale</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
