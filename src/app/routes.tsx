import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Sensors } from "./components/Sensors";
import { LogMonitoring } from "./components/LogMonitoring";
import { MLPrediction } from "./components/MLPrediction";
import { Alerts } from "./components/Alerts";
import { Reports } from "./components/Reports";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "sensors", Component: Sensors },
      { path: "logs", Component: LogMonitoring },
      { path: "prediction", Component: MLPrediction },
      { path: "alerts", Component: Alerts },
      { path: "reports", Component: Reports },
    ],
  },
]);
