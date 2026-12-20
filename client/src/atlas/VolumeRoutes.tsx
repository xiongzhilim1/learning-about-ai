import { Route, Switch } from "wouter";
import MapPage from "./pages/MapPage";
import NothingHere from "./pages/NothingHere";
import PlatePage from "./pages/PlatePage";
import type { Volume } from "./types";

export default function VolumeRoutes({ volume }: { volume: Volume }) {
  return (
    <Switch>
      <Route path={volume.path}>
        <MapPage volume={volume} />
      </Route>
      <Route path={`${volume.path}/plates/:id`}>{({ id }) => <PlatePage volume={volume} id={id} />}</Route>
      <Route component={NothingHere} />
    </Switch>
  );
}
