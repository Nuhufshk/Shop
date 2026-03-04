import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { ReactNode } from 'react';

interface ProductFormDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: { name: string; price: number; quantity: number }) => void;
  title: string;
  submitLabel: string;
  trigger?: ReactNode;
  formData: {
    name: string;
    price: string;
    quantity: string;
  };
  onFormDataChange: (data: { name: string; price: string; quantity: string }) => void;
}

export function ProductFormDialog({
  isOpen,
  onOpenChange,
  onSubmit,
  title,
  submitLabel,
  trigger,
  formData,
  onFormDataChange,
}: ProductFormDialogProps) {
  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.price || !formData.quantity) {
      toast.error('Please fill in all fields');
      return;
    }

    const price = parseFloat(formData.price);
    const quantity = parseInt(formData.quantity, 10);

    if (price <= 0 || quantity <= 0) {
      toast.error('Price and quantity must be greater than 0');
      return;
    }

    onSubmit({ name: formData.name, price, quantity });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Product Name</label>
            <Input
              placeholder="e.g., Laptop"
              value={formData.name}
              onChange={(e) => onFormDataChange({ ...formData, name: e.target.value })}
              className="bg-input text-foreground border-border"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Price ($)</label>
            <Input
              type="number"
              placeholder="0.00"
              step="0.01"
              value={formData.price}
              onChange={(e) => onFormDataChange({ ...formData, price: e.target.value })}
              className="bg-input text-foreground border-border"
              min="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Quantity</label>
            <Input
              type="number"
              placeholder="0"
              value={formData.quantity}
              onChange={(e) => onFormDataChange({ ...formData, quantity: e.target.value })}
              className="bg-input text-foreground border-border"
              min="0"
            />
          </div>
          <Button
            onClick={handleSubmit}
            className="w-full bg-primary hover:bg-primary/90 text-white"
          >
            {submitLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
