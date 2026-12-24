import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import AtlasShell from "./AtlasShell";
import Home from "./pages/Home";
import NothingHere from "./pages/NothingHere";
import VolumeIndex from "./pages/VolumeIndex";
import VolumeRoutes from "./VolumeRoutes";
import { ai } from "./volumes/ai";

// The build replaces DEV with false, which drops this import and its data from production.
const SampleDates = import.meta.env.DEV ? lazy(() => import("./dev/sampleDates")) : null;

export default function AtlasRoutes() {
  return (
    <AtlasShell>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/atlas" component={VolumeIndex} />
        <Route path="/atlas/ai/*?">
          <VolumeRoutes volume={ai} />
        </Route>
        {import.meta.env.DEV && SampleDates && (
          <Route path="/atlas/sample-dates/*?">
            <Suspense fallback={null}>
              <SampleDates />
            </Suspense>
          </Route>
        )}
        <Route component={NothingHere} />
      </Switch>
    </AtlasShell>
  );
}
