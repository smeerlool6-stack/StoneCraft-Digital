import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ColorbondFencing from "@/pages/ColorbondFencing";
import GlassPoolFencing from "@/pages/GlassPoolFencing";
import AluminiumFencing from "@/pages/AluminiumFencing";
import TimberFencing from "@/pages/TimberFencing";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/colorbond-fencing" component={ColorbondFencing} />
      <Route path="/glass-pool-fencing" component={GlassPoolFencing} />
      <Route path="/aluminium-fencing" component={AluminiumFencing} />
      <Route path="/timber-fencing" component={TimberFencing} />
      <Route component={NotFound} />
    </Switch>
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