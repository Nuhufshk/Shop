import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Settings as SettingsIcon, Trash2, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useTheme } from '@/contexts/ThemeContext';

/**
 * Design Philosophy: Modern Business Dashboard
 * - Clean card-based layout with teal accents
 * - Consistent spacing and typography hierarchy
 * - Settings management with data clearing option
 */
export default function Settings() {
  const { theme, toggleTheme } = useTheme();
  const [isClearing, setIsClearing] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleClearData = () => {
    setIsClearing(true);
    try {
      localStorage.removeItem('inventory_products');
      localStorage.removeItem('inventory_sales');
      toast.success('All data cleared successfully');
      setIsClearing(false);
      setShowClearConfirm(false);
      // Reload page to reset the app
      setTimeout(() => window.location.reload(), 500);
    } catch (error) {
      toast.error('Failed to clear data');
      setIsClearing(false);
      setShowClearConfirm(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container py-8">
          <div className="flex items-center gap-3 mb-2">
            <SettingsIcon className="text-teal-600" size={32} />
            <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          </div>
          <p className="text-muted-foreground">Manage application preferences and data</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-12">
        <div className="grid gap-6 max-w-2xl">
          {/* General Settings */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">General Settings</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Application Theme</p>
                  <p className="text-sm text-muted-foreground">{theme === 'dark' ? 'Dark' : 'Light'} mode is currently active</p>
                </div>
                <Button
                  variant="outline"
                  onClick={toggleTheme}
                  className="gap-2"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4" />
                      Dark Mode
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Data Management</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-destructive/5 border border-destructive/20 rounded-lg">
                <div>
                  <p className="font-medium text-foreground">Clear All Data</p>
                  <p className="text-sm text-muted-foreground">
                    Remove all products, sales records, and inventory data
                  </p>
                </div>
                <Button
                  variant="destructive"
                  onClick={() => setShowClearConfirm(true)}
                  disabled={isClearing}
                  className="gap-2"
                >
                  <Trash2 size={16} />
                  {isClearing ? 'Clearing...' : 'Clear Data'}
                </Button>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold mb-4 text-foreground">About</h2>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Application:</span> Inventory & Sales Management MVP
              </p>
              <p>
                <span className="font-medium text-foreground">Version:</span> 1.0.0
              </p>
              <p>
                <span className="font-medium text-foreground">Storage:</span> Browser localStorage
              </p>
              <p>
                <span className="font-medium text-foreground">Data Persistence:</span> All data is stored locally on your device
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Clear Data Confirmation Dialog */}
      <AlertDialog open={showClearConfirm} onOpenChange={setShowClearConfirm}>
        <AlertDialogContent>
          <AlertDialogTitle>Clear All Data</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to clear all inventory and sales data? This action cannot be undone. All products, sales records, and inventory information will be permanently deleted.
          </AlertDialogDescription>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleClearData}
              disabled={isClearing}
              className="bg-destructive hover:bg-destructive/90 text-white"
            >
              {isClearing ? 'Clearing...' : 'Clear Data'}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
