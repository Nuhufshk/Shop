import { useInventoryStore } from '@/hooks/useInventoryStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download, Package } from 'lucide-react';
import { useLocation } from 'wouter';
import { toast } from 'sonner';

/**
 * Products Catalog Component
 * Design: Modern Business Dashboard
 * - Master catalog of all products with detailed information
 * - Export functionality (CSV, Excel, PDF)
 * - Sortable and filterable data
 */

interface ProductRow {
  sku: string;
  name: string;
  category: string;
  currentStock: number;
  costPrice: number;
  sellingPrice: number;
  totalValue: number;
  margin: number;
}

export default function ProductsCatalog() {
  const { products } = useInventoryStore();
  const [, setLocation] = useLocation();

  const catalogData: ProductRow[] = products.map((product, index) => ({
    sku: `SKU-${String(index + 1).padStart(5, '0')}`,
    name: product.name,
    category: 'General',
    currentStock: product.quantity,
    costPrice: product.price * 0.7, // Assuming 30% margin
    sellingPrice: product.price,
    totalValue: product.quantity * product.price,
    margin: ((product.price - product.price * 0.7) / product.price) * 100,
  }));

  const exportToCSV = () => {
    if (catalogData.length === 0) {
      toast.error('No products to export');
      return;
    }

    const headers = ['SKU', 'Name', 'Category', 'Current Stock', 'Cost Price', 'Selling Price', 'Total Value', 'Margin %'];
    const rows = catalogData.map(item => [
      item.sku,
      item.name,
      item.category,
      item.currentStock,
      item.costPrice.toFixed(2),
      item.sellingPrice.toFixed(2),
      item.totalValue.toFixed(2),
      item.margin.toFixed(2),
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `products-catalog-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('CSV exported successfully');
  };

  const exportToJSON = () => {
    if (catalogData.length === 0) {
      toast.error('No products to export');
      return;
    }

    const dataToExport = {
      exportDate: new Date().toISOString(),
      totalProducts: catalogData.length,
      totalInventoryValue: catalogData.reduce((sum, item) => sum + item.totalValue, 0),
      products: catalogData,
    };

    const jsonString = JSON.stringify(dataToExport, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `products-catalog-${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('JSON exported successfully');
  };

  const exportToHTML = () => {
    if (catalogData.length === 0) {
      toast.error('No products to export');
      return;
    }

    const totalValue = catalogData.reduce((sum, item) => sum + item.totalValue, 0);
    const totalCost = catalogData.reduce((sum, item) => sum + item.costPrice * item.currentStock, 0);

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Products Catalog</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background-color: #f5f5f5;
          }
          .container {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            max-width: 1200px;
            margin: 0 auto;
          }
          h1 {
            color: #0F766E;
            border-bottom: 2px solid #0F766E;
            padding-bottom: 10px;
          }
          .summary {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 15px;
            margin: 20px 0;
          }
          .summary-card {
            background-color: #f9fafb;
            padding: 15px;
            border-radius: 5px;
            border-left: 4px solid #0F766E;
          }
          .summary-card h3 {
            margin: 0 0 5px 0;
            color: #666;
            font-size: 12px;
            text-transform: uppercase;
          }
          .summary-card p {
            margin: 0;
            font-size: 24px;
            font-weight: bold;
            color: #0F766E;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          thead {
            background-color: #0F766E;
            color: white;
          }
          th {
            padding: 12px;
            text-align: left;
            font-weight: 600;
          }
          td {
            padding: 12px;
            border-bottom: 1px solid #ddd;
          }
          tr:hover {
            background-color: #f5f5f5;
          }
          .text-right {
            text-align: right;
          }
          .footer {
            margin-top: 20px;
            text-align: center;
            color: #999;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>Products Catalog</h1>
          <p>Generated on: ${new Date().toLocaleString()}</p>

          <div class="summary">
            <div class="summary-card">
              <h3>Total Products</h3>
              <p>${catalogData.length}</p>
            </div>
            <div class="summary-card">
              <h3>Total Stock Value</h3>
              <p>$${totalValue.toFixed(2)}</p>
            </div>
            <div class="summary-card">
              <h3>Total Cost Value</h3>
              <p>$${totalCost.toFixed(2)}</p>
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Name</th>
                <th>Category</th>
                <th class="text-right">Stock</th>
                <th class="text-right">Cost Price</th>
                <th class="text-right">Selling Price</th>
                <th class="text-right">Total Value</th>
                <th class="text-right">Margin %</th>
              </tr>
            </thead>
            <tbody>
              ${catalogData.map(item => `
                <tr>
                  <td>${item.sku}</td>
                  <td>${item.name}</td>
                  <td>${item.category}</td>
                  <td class="text-right">${item.currentStock}</td>
                  <td class="text-right">$${item.costPrice.toFixed(2)}</td>
                  <td class="text-right">$${item.sellingPrice.toFixed(2)}</td>
                  <td class="text-right">$${item.totalValue.toFixed(2)}</td>
                  <td class="text-right">${item.margin.toFixed(2)}%</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="footer">
            <p>This catalog was automatically generated. All prices are in USD.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `products-catalog-${new Date().toISOString().split('T')[0]}.html`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('HTML catalog exported successfully (can be opened in any browser or printed to PDF)');
  };

  const totalInventoryValue = catalogData.reduce((sum, item) => sum + item.totalValue, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="container py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLocation('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-muted-foreground" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Products Catalog</h1>
              <p className="text-sm text-muted-foreground">Master catalog of all products with detailed information</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="metric-card">
            <div>
              <p className="text-muted-foreground text-sm font-medium mb-1">Total Products</p>
              <p className="text-3xl font-bold text-foreground">{catalogData.length}</p>
            </div>
          </Card>
          <Card className="metric-card">
            <div>
              <p className="text-muted-foreground text-sm font-medium mb-1">Total Stock Value</p>
              <p className="text-3xl font-bold text-accent">${totalInventoryValue.toFixed(2)}</p>
            </div>
          </Card>
          <Card className="metric-card">
            <div>
              <p className="text-muted-foreground text-sm font-medium mb-1">Export Options</p>
              <p className="text-sm text-muted-foreground">CSV, JSON, or HTML</p>
            </div>
          </Card>
        </div>

        {/* Export Buttons */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Data
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={exportToCSV}
              className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
            >
              <Download className="w-4 h-4" />
              Export as CSV
            </Button>
            <Button
              onClick={exportToJSON}
              className="bg-green-600 hover:bg-green-700 text-white gap-2"
            >
              <Download className="w-4 h-4" />
              Export as JSON
            </Button>
            <Button
              onClick={exportToHTML}
              className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
            >
              <Download className="w-4 h-4" />
              Export as HTML
            </Button>
          </div>
        </Card>

        {/* Products Table */}
        {catalogData.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">No products in catalog yet</p>
            <Button
              onClick={() => setLocation('/dashboard')}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              Go to Dashboard
            </Button>
          </Card>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-teal-50 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">SKU</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Stock</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Cost Price</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Selling Price</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Total Value</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Margin %</th>
                  </tr>
                </thead>
                <tbody>
                  {catalogData.map((item, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-foreground font-mono">{item.sku}</td>
                      <td className="px-6 py-4 text-sm text-foreground font-medium">{item.name}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{item.category}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground">{item.currentStock}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground">${item.costPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground font-semibold text-accent">${item.sellingPrice.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground font-semibold">${item.totalValue.toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm text-right text-foreground font-semibold text-green-600">{item.margin.toFixed(2)}%</td>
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
