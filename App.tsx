import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Admin from "@/pages/admin";
import AdminLogin from "@/pages/admin-login";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingButtons } from "@/components/floating-buttons";
import { ProtectedRoute } from "@/components/protected-route";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      {/* Public homepage */}
      <Route path="/">
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar />
          <main className="flex-1">
            <Home />
          </main>
          <Footer />
          <FloatingButtons />
        </div>
      </Route>

      {/* Admin login — public */}
      <Route path="/admin/login">
        <AdminLogin />
      </Route>

      {/* Admin dashboard — protected */}
      <Route path="/admin">
        <ProtectedRoute>
          <div className="min-h-screen flex flex-col font-sans bg-muted/20">
            <main className="flex-1">
              <Admin />
            </main>
          </div>
        </ProtectedRoute>
      </Route>

      <Route component={NotFound} />
    </Switch>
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
