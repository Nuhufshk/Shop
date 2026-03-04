import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, CheckCircle } from 'lucide-react';

export default function ReceiveStock() {
  const receipts = [
    {
      id: 'REC-001',
      poNumber: 'PO-001',
      date: '2024-02-28',
      supplier: 'ABC Supplies Co.',
      items: 12,
      status: 'Received',
      quantity: 50,
      cost: 2500.00,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Receive Stock</h1>
            <p className="text-sm text-muted-foreground">Process incoming inventory against purchase orders</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
            <Plus className="w-4 h-4" />
            Receive Stock
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {receipts.length === 0 ? (
          <Card className="p-12 text-center">
            <CheckCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No stock received yet</p>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-teal-50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Receipt ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">PO Number</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Supplier</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Quantity</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Cost</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {receipts.map((receipt) => (
                    <tr key={receipt.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono font-semibold text-foreground">{receipt.id}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{receipt.poNumber}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{receipt.supplier}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{receipt.date}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground">{receipt.quantity}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground font-semibold">${receipt.cost.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          {receipt.status}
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
