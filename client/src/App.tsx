import { Switch, Route } from "wouter";
import { lazy, Suspense } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

// Lazy load service pages - reduces initial bundle
const ColorbondFencing = lazy(() => import("@/pages/ColorbondFencing"));
const GlassPoolFencing = lazy(() => import("@/pages/GlassPoolFencing"));
const AluminiumFencing = lazy(() => import("@/pages/AluminiumFencing"));
const TimberFencing = lazy(() => import("@/pages/TimberFencing"));

function LoadingSpinner() {
  return <div className="min-h-screen flex items-center justify-center bg-white" />;
}

function Router() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/colorbond-fencing" component={ColorbondFencing} />
        <Route path="/glass-pool-fencing" component={GlassPoolFencing} />
        <Route path="/aluminium-fencing" component={AluminiumFencing} />
        <Route path="/timber-fencing" component={TimberFencing} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;