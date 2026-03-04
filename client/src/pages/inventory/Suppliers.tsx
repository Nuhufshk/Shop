import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus, Building2 } from 'lucide-react';

export default function Suppliers() {
  const suppliers = [
    {
      id: 'SUP-001',
      name: 'ABC Supplies Co.',
      contact: 'John Doe',
      email: 'john@abcsupplies.com',
      phone: '+1 (555) 123-4567',
      paymentTerms: 'Net 30',
      rating: 4.5,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Suppliers</h1>
            <p className="text-sm text-muted-foreground">Manage vendor information and contacts</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
            <Plus className="w-4 h-4" />
            Add Supplier
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {suppliers.length === 0 ? (
          <Card className="p-12 text-center">
            <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No suppliers added yet</p>
          </Card>
        ) : (
          <div className="grid gap-6">
            {suppliers.map((supplier) => (
              <Card key={supplier.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{supplier.name}</h3>
                    <p className="text-sm text-muted-foreground">{supplier.contact}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Email</p>
                    <p className="text-sm text-foreground">{supplier.email}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Phone</p>
                    <p className="text-sm text-foreground">{supplier.phone}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Payment Terms</p>
                    <p className="text-sm text-foreground">{supplier.paymentTerms}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Rating</p>
                    <p className="text-sm font-semibold text-foreground">⭐ {supplier.rating}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
