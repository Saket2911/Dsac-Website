import React, { Suspense, lazy } from "react";
import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "./components/ui/toaster";
import { TooltipProvider } from "./components/ui/tooltip";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";

const Home = lazy(() => import("./pages/Home"));
const AboutDSAC = lazy(() => import("./pages/AboutDSAC"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const DailyQuestion = lazy(() => import("./pages/DailyQuestion"));
const Contests = lazy(() => import("./pages/Contests"));
const Events = lazy(() => import("./pages/Events"));
const Resources = lazy(() => import("./pages/Resources"));
const Profile = lazy(() => import("./pages/Profile"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const Admin = lazy(() => import("./pages/Admin"));
const NotFound = lazy(() => import("./pages/not-found"));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function PublicPage({ children }) {
  return <Layout>{children}</Layout>;
}

function ProtectedPage({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Redirect to="/login" />;
  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <Switch>
          <Route path="/login">
            {isAuthenticated ? <Redirect to="/" /> : <AuthPage />}
          </Route>

          {/* Public pages */}
          <Route path="/">
            <PublicPage>
              <Home />
            </PublicPage>
          </Route>
          <Route path="/about">
            <PublicPage>
              <AboutDSAC />
            </PublicPage>
          </Route>
          <Route path="/events">
            <PublicPage>
              <Events />
            </PublicPage>
          </Route>
          <Route path="/resources">
            <PublicPage>
              <Resources />
            </PublicPage>
          </Route>
          <Route path="/contests">
            <PublicPage>
              <Contests />
            </PublicPage>
          </Route>
          <Route path="/leaderboard">
            <PublicPage>
              <Leaderboard />
            </PublicPage>
          </Route>
          <Route path="/profile/:username">
            <PublicPage>
              <Profile />
            </PublicPage>
          </Route>

          {/* Sign-in required */}
          <Route path="/dashboard">
            <ProtectedPage>
              <Dashboard />
            </ProtectedPage>
          </Route>
          <Route path="/daily">
            <PublicPage>
              <DailyQuestion />
            </PublicPage>
          </Route>
          <Route path="/profile">
            <ProtectedPage>
              <Profile />
            </ProtectedPage>
          </Route>
          <Route path="/admin">
            <ProtectedPage>
              <Admin />
            </ProtectedPage>
          </Route>

          <Route>
            <PublicPage>
              <NotFound />
            </PublicPage>
          </Route>
        </Switch>
      </Suspense>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <AppRoutes />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
