import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Package } from 'lucide-react';
import { useLocation } from 'wouter';
import { toast } from 'sonner';

export default function Purchases() {
  const [, setLocation] = useLocation();

  const purchaseOrders = [
    {
      id: 'PO-001',
      supplier: 'ABC Supplies Co.',
      date: '2024-02-28',
      dueDate: '2024-03-10',
      status: 'Pending',
      total: 5200.00,
      items: 12,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Purchases</h1>
            <p className="text-sm text-muted-foreground">Create and manage supplier orders</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
            <Plus className="w-4 h-4" />
            New Purchase Order
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {purchaseOrders.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No purchase orders yet</p>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-teal-50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">PO Number</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Supplier</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Order Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Due Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Items</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Total</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {purchaseOrders.map((po) => (
                    <tr key={po.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono font-semibold text-foreground">{po.id}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{po.supplier}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{po.date}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{po.dueDate}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{po.items}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground font-semibold">${po.total.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                          {po.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <Button variant="outline" size="sm">View</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
