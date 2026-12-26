import { Redirect, Route, Switch, Router } from "wouter";
import CourseLayout from "../components/CourseLayout";
import { MODULES } from "./content/modules";
import Home from "./pages/Home";
import MentalModel from "./pages/MentalModel";
import Tenets from "./pages/Tenets";
import Modules from "./pages/Modules";
import ModuleDetail from "./pages/ModuleDetail";
import Exercises from "./pages/Exercises";
import Resources from "./pages/Resources";
import Proficiency from "./pages/Proficiency";
import NotFound from "@/pages/NotFound";

export default function HarnessEngineeringRoutes() {
  return (
    <Router base="/harness-engineering">
      <CourseLayout slug="harness-engineering" moduleLabel={(slug) => `Module ${MODULES.find((m) => m.slug === slug)?.number ?? ""}`}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/mental-model" component={MentalModel} />
          <Route path="/tenets" component={Tenets} />
          <Route path="/modules" component={Modules} />
          <Route path="/modules/:slug" component={ModuleDetail} />
          <Route path="/exercises" component={Exercises} />
          <Route path="/levels" component={Proficiency} />
          <Route path="/resources" component={Resources} />
          {/* The Simulator is not built yet; old links land on the modules. */}
          <Route path="/simulator">
            <Redirect to="/modules" replace />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </CourseLayout>
    </Router>
  );
}
