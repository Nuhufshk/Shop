import { useLocation } from 'wouter';
import Business from './settings/Business';
import Tax from './settings/Tax';
import PaymentSettings from './settings/PaymentSettings';
import Receipt from './settings/Receipt';
import Currency from './settings/Currency';

export default function SettingsLayout() {
  const [location] = useLocation();

  const renderContent = () => {
    switch (location) {
      case '/settings/business':
        return <Business />;
      case '/settings/tax':
        return <Tax />;
      case '/settings/payment-settings':
        return <PaymentSettings />;
      case '/settings/receipt':
        return <Receipt />;
      case '/settings/currency':
        return <Currency />;
      default:
        return <Business />;
    }
  };

  return <div className="min-h-screen bg-background">{renderContent()}</div>;
}
