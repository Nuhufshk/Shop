import { useLocation } from 'wouter';
import ProductsCatalog from './inventory/ProductsCatalog';
import Purchases from './inventory/Purchases';
import AdjustStock from './inventory/AdjustStock';
import Transfers from './inventory/Transfers';
import Suppliers from './inventory/Suppliers';
import ReceiveStock from './inventory/ReceiveStock';

export default function InventoryLayout() {
  const [location] = useLocation();

  const renderContent = () => {
    switch (location) {
      case '/inventory/products':
        return <ProductsCatalog />;
      case '/inventory/purchases':
        return <Purchases />;
      case '/inventory/adjust-stock':
        return <AdjustStock />;
      case '/inventory/transfers':
        return <Transfers />;
      case '/inventory/suppliers':
        return <Suppliers />;
      case '/inventory/receive-stock':
        return <ReceiveStock />;
      default:
        return <ProductsCatalog />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderContent()}
    </div>
  );
}
