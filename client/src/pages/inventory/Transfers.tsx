import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Truck } from 'lucide-react';

export default function Transfers() {
  const transfers = [
    {
      id: 'TRF-001',
      date: '2024-02-28',
      from: 'Main Store',
      to: 'Branch Store',
      status: 'Completed',
      items: 15,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Stock Transfers</h1>
            <p className="text-sm text-muted-foreground">Manage stock between locations</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
            <Plus className="w-4 h-4" />
            New Transfer
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {transfers.length === 0 ? (
          <Card className="p-12 text-center">
            <Truck className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No transfers recorded</p>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-teal-50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Transfer ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">From</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">To</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Items</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transfers.map((transfer) => (
                    <tr key={transfer.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono font-semibold text-foreground">{transfer.id}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{transfer.date}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{transfer.from}</td>
                      <td className="px-6 py-4 text-sm text-foreground">{transfer.to}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground">{transfer.items}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          {transfer.status}
                        </span>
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
