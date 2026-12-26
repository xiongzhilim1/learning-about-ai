import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import SiteShell from "./layouts/SiteShell";
import AtlasShell from "./atlas/AtlasShell";

const AboutMe = lazy(() => import("@/pages/AboutMe"));
const DesignGuide = lazy(() => import("@/pages/DesignGuide"));
const AtlasRoutes = lazy(() => import("./atlas/routes"));
const DigitalBrain = lazy(() => import("@/pages/DigitalBrain"));
const AiRoutes = lazy(() => import("./sections/ai/routes"));
const AiLanding = lazy(() => import("./sections/ai/AiLanding"));

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Switch>
            {/* The site opens on the Atlas. */}
            <Route path="/">
              <Suspense fallback={<div className="atlas min-h-screen" />}>
                <AtlasRoutes />
              </Suspense>
            </Route>
            <Route path="/atlas/*?">
              <Suspense fallback={<div className="atlas min-h-screen" />}>
                <AtlasRoutes />
              </Suspense>
            </Route>
            {/* About and the courses wear the Atlas header and footer. */}
            <Route path="/about">
              <AtlasShell>
                <Suspense fallback={null}>
                  <AboutMe />
                </Suspense>
              </AtlasShell>
            </Route>
            <Route path="/ai">
              <AtlasShell>
                <Suspense fallback={null}>
                  <AiLanding />
                </Suspense>
              </AtlasShell>
            </Route>
            <Route path="/ai/*">
              <AtlasShell>
                <Suspense fallback={null}>
                  <AiRoutes />
                </Suspense>
              </AtlasShell>
            </Route>
            <Route>
              <SiteShell>
                <Suspense fallback={null}>
                <Switch>
                  <Route path="/digital-brain" component={DigitalBrain} />
                  <Route path="/design" component={DesignGuide} />
                  <Route component={NotFound} />
                </Switch>
                </Suspense>
              </SiteShell>
            </Route>
          </Switch>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
