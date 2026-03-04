import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, ClipboardList } from 'lucide-react';

export default function AdjustStock() {
  const adjustmentLogs = [
    {
      id: 'ADJ-001',
      date: '2024-02-28',
      product: 'Laptop Pro',
      quantity: -5,
      reason: 'Damaged in transit',
      reference: 'INV-001',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Adjust Stock</h1>
            <p className="text-sm text-muted-foreground">Record manual inventory adjustments</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
            <Plus className="w-4 h-4" />
            New Adjustment
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {adjustmentLogs.length === 0 ? (
          <Card className="p-12 text-center">
            <ClipboardList className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No adjustments recorded</p>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-teal-50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Product</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Quantity</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Reason</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Reference</th>
                  </tr>
                </thead>
                <tbody>
                  {adjustmentLogs.map((log) => (
                    <tr key={log.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono font-semibold text-foreground">{log.id}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{log.date}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{log.product}</td>
                      <td className={`px-6 py-4 text-sm text-right font-semibold ${log.quantity < 0 ? 'text-destructive' : 'text-green-600'}`}>
                        {log.quantity > 0 ? '+' : ''}{log.quantity}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{log.reason}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{log.reference}</td>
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
