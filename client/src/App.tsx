import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Dashboard from "@/pages/Dashboard";
import Products from "@/pages/Products";
import InventoryLayout from "@/pages/InventoryLayout";
import Sales from "@/pages/Sales";
import History from "@/pages/History";
import Users from "@/pages/Users";
import Settings from "@/pages/Settings";
import SettingsLayout from "@/pages/SettingsLayout";
import Sidebar from "@/components/Sidebar";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { SidebarProvider, useSidebarContext } from "./contexts/SidebarContext";
import { cn } from "@/lib/utils";


function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Dashboard} />
      <Route path={"/dashboard"} component={Dashboard} />
      <Route path={"/products"} component={Products} />
      <Route path={"/inventory/*"} component={InventoryLayout} />
      <Route path={"/sales"} component={Sales} />
      <Route path={"/history"} component={History} />
      <Route path={"/users"} component={Users} />
      <Route path={"/settings/*"} component={SettingsLayout} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// Design: Modern Business Dashboard
// - Teal (#0F766E) primary color with amber (#F59E0B) accents
// - Clean white background (#F9FAFB) for reduced cognitive load
// - Card-based layout with subtle shadows
// - Collapsible sidebar with hover and lock functionality
// - Smooth transitions and micro-interactions

function AppContent() {
  const { isExpanded } = useSidebarContext();

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        switchable
      >
        <TooltipProvider>
          <Toaster />
          <Sidebar />
          <div className={cn(
            'transition-all duration-300 ease-in-out',
            isExpanded ? 'ml-64' : 'ml-20'
          )}>
            <Router />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <SidebarProvider>
      <AppContent />
    </SidebarProvider>
  );
}

export default App;
