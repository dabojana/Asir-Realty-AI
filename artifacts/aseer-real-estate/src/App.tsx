import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Layout
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

// Pages
import Home from "@/pages/Home";
import Properties from "@/pages/Properties";
import PropertyDetail from "@/pages/PropertyDetail";
import AiMarket from "@/pages/AiMarket";
import MapView from "@/pages/MapView";
import Auth from "@/pages/Auth";
import Dashboard from "@/pages/Dashboard";
import Tools from "@/pages/Tools";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const NO_FOOTER_ROUTES = ["/map"];

function Router() {
  const [location] = useLocation();
  const showFooter = !NO_FOOTER_ROUTES.some(r => location.startsWith(r));
  const hasCustomHomeShell = location === "/";

  return (
    <div className="flex flex-col min-h-screen">
      {!hasCustomHomeShell && <Navbar />}
      <main className="flex-grow">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/properties" component={Properties} />
          <Route path="/properties/:id" component={PropertyDetail} />
          <Route path="/market" component={AiMarket} />
          <Route path="/map" component={MapView} />
          <Route path="/auth" component={Auth} />
          <Route path="/dashboard" component={Dashboard} />
          <Route path="/tools" component={Tools} />
          <Route component={NotFound} />
        </Switch>
      </main>
      {!hasCustomHomeShell && showFooter && <Footer />}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
