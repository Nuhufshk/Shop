import { useInventoryStore } from '@/hooks/useInventoryStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, DollarSign, Package } from 'lucide-react';
import { useLocation } from 'wouter';

/**
 * Sales History Component
 * Design: Modern Business Dashboard
 * - Display recent sales transactions
 * - Filter by date range
 * - Summary statistics
 */
export default function History() {
  const { getSalesHistory, getTotalSalesToday } = useInventoryStore();
  const [, setLocation] = useLocation();

  const recentSales = getSalesHistory(7).sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const todaysSalesTotal = getTotalSalesToday();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const groupedByDate = recentSales.reduce((acc, sale) => {
    const date = formatDate(sale.timestamp);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(sale);
    return acc;
  }, {} as Record<string, typeof recentSales>);

  const totalRevenue = recentSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  const totalTransactions = recentSales.length;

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
            <h1 className="text-2xl font-bold text-foreground">Sales History</h1>
            <p className="text-sm text-muted-foreground">View your recent sales transactions</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">7-Day Revenue</p>
                <p className="text-3xl font-bold text-foreground">${totalRevenue.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Transactions</p>
                <p className="text-3xl font-bold text-foreground">{totalTransactions}</p>
                <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Package className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="metric-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium mb-1">Today's Sales</p>
                <p className="text-3xl font-bold text-foreground">${todaysSalesTotal.toFixed(2)}</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Sales List */}
        {recentSales.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No sales recorded yet</p>
            <Button
              onClick={() => setLocation('/sales')}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Record Your First Sale
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedByDate).map(([date, sales]) => (
              <div key={date}>
                <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  {date}
                </h3>
                <div className="space-y-2">
                  {sales.map(sale => (
                    <Card key={sale.id} className="p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <Package className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">{sale.productName}</p>
                              <p className="text-xs text-muted-foreground">
                                {formatTime(sale.timestamp)} • Qty: {sale.quantity}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-mono font-bold text-accent text-lg">
                            ${sale.totalAmount.toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ${(sale.totalAmount / sale.quantity).toFixed(2)} each
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
