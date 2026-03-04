import { useState } from 'react';
import { useInventoryStore } from '@/hooks/useInventoryStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Edit2, Trash2, Plus, ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';
import { toast } from 'sonner';
import { ProductFormDialog } from '@/components/ProductFormDialog';

/**
 * Products Management Component
 * Design: Modern Business Dashboard
 * - Product list with add/edit/delete functionality
 * - Modal dialogs for quick actions
 * - Responsive grid layout
 */
export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useInventoryStore();
  const [, setLocation] = useLocation();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: '',
  });

  const handleAddProduct = (data: { name: string; price: number; quantity: number }) => {
    try {
      addProduct(data.name, data.price, data.quantity);
      toast.success('Product added successfully');
      setFormData({ name: '', price: '', quantity: '' });
      setIsAddDialogOpen(false);
    } catch (error) {
      console.error('Error adding product:', error);
      const message = error instanceof Error ? error.message : 'Failed to add product';
      toast.error(message);
    }
  };

  const handleEditProduct = (data: { name: string; price: number; quantity: number }) => {
    if (!editingId) {
      toast.error('No product selected for editing');
      return;
    }

    try {
      updateProduct(editingId, {
        name: data.name,
        price: data.price,
        quantity: data.quantity,
      });
      toast.success('Product updated successfully');
      setFormData({ name: '', price: '', quantity: '' });
      setEditingId(null);
      setIsEditDialogOpen(false);
    } catch (error) {
      console.error('Error updating product:', error);
      const message = error instanceof Error ? error.message : 'Failed to update product';
      toast.error(message);
    }
  };

  const handleDeleteProduct = (id: string) => {
    deleteProduct(id);
    toast.success('Product deleted successfully');
    setDeleteConfirmId(null);
  };

  const openEditDialog = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
      setFormData({
        name: product.name,
        price: product.price.toString(),
        quantity: product.quantity.toString(),
      });
      setEditingId(id);
      setIsEditDialogOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation('/')}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Product Management</h1>
              <p className="text-sm text-muted-foreground">Add, edit, or remove products from your inventory</p>
            </div>
          </div>
          <ProductFormDialog
            isOpen={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            onSubmit={handleAddProduct}
            title="Add New Product"
            submitLabel="Add Product"
            formData={formData}
            onFormDataChange={setFormData}
            trigger={
              <Button className="bg-primary hover:bg-primary/90 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            }
          />
        </div>
      </div>

      {/* Products List */}
      <div className="container py-8">
        {products.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground mb-4">No products yet. Add your first product to get started.</p>
            <ProductFormDialog
              isOpen={isAddDialogOpen}
              onOpenChange={setIsAddDialogOpen}
              onSubmit={handleAddProduct}
              title="Add New Product"
              submitLabel="Add Product"
              formData={formData}
              onFormDataChange={setFormData}
              trigger={
                <Button className="bg-primary hover:bg-primary/90 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Add First Product
                </Button>
              }
            />
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map(product => (
              <Card key={product.id} className="metric-card flex flex-col">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{product.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Price:</span>
                      <span className="font-mono font-semibold text-primary">${product.price.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Stock:</span>
                      <span className={`font-mono font-semibold ${product.quantity <= 5 ? 'text-destructive' : 'text-foreground'}`}>
                        {product.quantity} units
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Value:</span>
                      <span className="font-mono font-semibold text-accent">
                        ${(product.price * product.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 pt-4 border-t border-border">
                  <ProductFormDialog
                    isOpen={isEditDialogOpen && editingId === product.id}
                    onOpenChange={setIsEditDialogOpen}
                    onSubmit={handleEditProduct}
                    title="Edit Product"
                    submitLabel="Update Product"
                    formData={formData}
                    onFormDataChange={setFormData}
                    trigger={
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(product.id)}
                        className="flex-1"
                      >
                        <Edit2 className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                    }
                  />
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteConfirmId(product.id)}
                    className="flex-1"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirmId !== null} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogTitle>Delete Product</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this product? This action cannot be undone.
          </AlertDialogDescription>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteConfirmId && handleDeleteProduct(deleteConfirmId)}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
