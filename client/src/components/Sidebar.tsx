import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Lock, LockOpen, Home, BarChart3, ShoppingCart, FileText, Users, Settings, User, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSidebarContext } from '@/contexts/SidebarContext';

interface SidebarTab {
  id: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

const sidebarTabs: SidebarTab[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={20} />, href: '/dashboard' },
  { id: 'inventory', label: 'Inventory', icon: <Home size={20} />, href: '/inventory/products' },
  { id: 'sales', label: 'Sales', icon: <ShoppingCart size={20} />, href: '/sales' },
  { id: 'report', label: 'Report', icon: <FileText size={20} />, href: '/history' },
  { id: 'users', label: 'Users', icon: <Users size={20} />, href: '/users' },
  { id: 'settings', label: 'Settings', icon: <Settings size={20} />, href: '/settings' },
];

const inventorySubTabs = [
  { id: 'products', label: 'Products', href: '/inventory/products' },
  { id: 'purchases', label: 'Purchases', href: '/inventory/purchases' },
  { id: 'adjust-stock', label: 'Adjust Stock', href: '/inventory/adjust-stock' },
  { id: 'transfers', label: 'Transfers', href: '/inventory/transfers' },
  { id: 'suppliers', label: 'Suppliers', href: '/inventory/suppliers' },
  { id: 'receive-stock', label: 'Receive Stock', href: '/inventory/receive-stock' },
];

const settingsSubTabs = [
  { id: 'business', label: 'Business', href: '/settings/business' },
  { id: 'tax', label: 'Tax', href: '/settings/tax' },
  { id: 'payment-settings', label: 'Payment Settings', href: '/settings/payment-settings' },
  { id: 'receipt', label: 'Receipt', href: '/settings/receipt' },
  { id: 'currency', label: 'Currency', href: '/settings/currency' },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 18) return 'Good Afternoon';
  return 'Good Evening';
}

export default function Sidebar() {
  const [isHovered, setIsHovered] = useState(false);
  const [inventoryExpanded, setInventoryExpanded] = useState(true);
  const [settingsExpanded, setSettingsExpanded] = useState(true);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [location, setLocation] = useLocation();
  const { isExpanded, setIsExpanded, isLocked, setIsLocked } = useSidebarContext();

  // Handle hover events
  const handleMouseEnter = () => {
    setIsHovered(true);
    if (!isLocked) {
      setIsExpanded(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (!isLocked) {
      setIsExpanded(false);
    }
  };

  // Toggle lock state
  const toggleLock = () => {
    setIsLocked(!isLocked);
    if (!isLocked) {
      setIsExpanded(true);
    }
  };

  // Close sidebar when clicking outside (if not locked)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        if (!isLocked) {
          setIsExpanded(false);
        }
      }
    };

    if (isExpanded && !isLocked) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isExpanded, isLocked, setIsExpanded, setIsLocked]);

  // Keep sidebar expanded when locked - this effect runs on every render to ensure locked sidebar stays expanded
  useEffect(() => {
    if (isLocked && !isExpanded) {
      setIsExpanded(true);
    }
  }, [isLocked, isExpanded, setIsExpanded]);

  return (
    <div
      ref={sidebarRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'fixed left-0 top-0 h-screen bg-gradient-to-b from-teal-700 to-teal-600 text-white transition-all duration-300 ease-in-out z-50',
        isExpanded ? 'w-64' : 'w-20'
      )}
    >
      {/* Sidebar Header with Profile */}
      <div className="flex items-center justify-between p-4 border-b border-teal-500/30 h-20">
        {isExpanded ? (
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex-shrink-0 w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <User size={20} className="text-teal-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-teal-100">{getGreeting()}</p>
              <p className="text-sm font-semibold truncate">Guest</p>
            </div>
          </div>
        ) : (
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <User size={20} className="text-teal-600" />
          </div>
        )}
        <button
          onClick={toggleLock}
          className={cn(
            'p-2 rounded-lg transition-all duration-200 flex-shrink-0',
            isHovered || isLocked ? 'hover:bg-teal-600 opacity-100' : 'opacity-0'
          )}
          title={isLocked ? 'Unlock sidebar' : 'Lock sidebar'}
        >
          {isLocked ? (
            <Lock size={18} className="text-yellow-300" />
          ) : (
            <LockOpen size={18} />
          )}
        </button>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2 px-3">
          {sidebarTabs.map((tab) => {
            const isActive = tab.id === 'inventory' ? location.startsWith('/inventory') : tab.id === 'settings' ? location.startsWith('/settings') : location === tab.href;

            if (tab.id === 'inventory') {
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setInventoryExpanded(!inventoryExpanded)}
                    className={cn(
                      'w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200',
                      isActive
                        ? 'bg-amber-400 text-teal-900 font-semibold shadow-md'
                        : 'text-teal-100 hover:bg-teal-600/50'
                    )}
                  >
                    <span className="flex-shrink-0">{tab.icon}</span>
                    {isExpanded && (
                      <>
                        <span className="truncate flex-1 text-left">{tab.label}</span>
                        <ChevronDown
                          size={16}
                          className={cn(
                            'flex-shrink-0 transition-transform duration-200',
                            inventoryExpanded ? 'rotate-180' : ''
                          )}
                        />
                      </>
                    )}
                  </button>

                  {/* Inventory Sub-tabs */}
                  {inventoryExpanded && (
                    <ul className="mt-2 space-y-1 pl-6">
                      {inventorySubTabs.map((subTab) => {
                        const isSubActive = location === subTab.href;
                        return (
                          <li key={subTab.id}>
                            <a
                              href={subTab.href}
                              onClick={(e) => {
                                e.preventDefault();
                                setLocation(subTab.href);
                              }}
                              className={cn(
                                'flex items-center px-4 py-2 rounded-lg text-sm transition-all duration-200',
                                isSubActive
                                  ? 'bg-amber-300 text-teal-900 font-semibold'
                                  : 'text-teal-100 hover:bg-teal-600/40'
                              )}
                            >
                              {isExpanded ? subTab.label : <span className="text-xs">{subTab.label.charAt(0)}</span>}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            }

            if (tab.id === 'settings') {
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setSettingsExpanded(!settingsExpanded)}
                    className={cn(
                      'w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200',
                      isActive
                        ? 'bg-amber-400 text-teal-900 font-semibold shadow-md'
                        : 'text-teal-100 hover:bg-teal-600/50'
                    )}
                  >
                    <span className="flex-shrink-0">{tab.icon}</span>
                    {isExpanded && (
                      <>
                        <span className="truncate flex-1 text-left">{tab.label}</span>
                        <ChevronDown
                          size={16}
                          className={cn(
                            'flex-shrink-0 transition-transform duration-200',
                            settingsExpanded ? 'rotate-180' : ''
                          )}
                        />
                      </>
                    )}
                  </button>

                  {/* Settings Sub-tabs */}
                  {settingsExpanded && (
                    <ul className="mt-2 space-y-1 pl-6">
                      {settingsSubTabs.map((subTab) => {
                        const isSubActive = location === subTab.href;
                        return (
                          <li key={subTab.id}>
                            <a
                              href={subTab.href}
                              onClick={(e) => {
                                e.preventDefault();
                                setLocation(subTab.href);
                              }}
                              className={cn(
                                'flex items-center px-4 py-2 rounded-lg text-sm transition-all duration-200',
                                isSubActive
                                  ? 'bg-amber-300 text-teal-900 font-semibold'
                                  : 'text-teal-100 hover:bg-teal-600/40'
                              )}
                            >
                              {isExpanded ? subTab.label : <span className="text-xs">{subTab.label.charAt(0)}</span>}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            }

            return (
              <li key={tab.id}>
                <a
                  href={tab.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation(tab.href);
                  }}
                  className={cn(
                    'flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200',
                    isActive
                      ? 'bg-amber-400 text-teal-900 font-semibold shadow-md'
                      : 'text-teal-100 hover:bg-teal-600/50'
                  )}
                >
                  <span className="flex-shrink-0">{tab.icon}</span>
                  {isExpanded && (
                    <span className="truncate">{tab.label}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
