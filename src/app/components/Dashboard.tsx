import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Flame, Wind, AlertTriangle, CheckCircle2, XCircle, Activity } from "lucide-react";

export function Dashboard() {
  const navigate = useNavigate();

  const recentLogs = [
    { id: 1, type: "INFO", message: "All sensors initialized successfully", time: "10:42:15", color: "text-blue-400" },
    { id: 2, type: "WARNING", message: "Gas level elevated: 680 PPM", time: "10:43:22", color: "text-yellow-400" },
    { id: 3, type: "INFO", message: "Temperature normal: 28°C", time: "10:44:01", color: "text-blue-400" },
    { id: 4, type: "ERROR", message: "Smoke detected in Zone A", time: "10:45:18", color: "text-red-400" },
    { id: 5, type: "WARNING", message: "LPG concentration rising", time: "10:46:33", color: "text-yellow-400" },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl text-white mb-2">Dashboard</h1>
          <p className="text-slate-400">Real-time monitoring overview</p>
        </div>
        <Badge className="bg-green-600 text-white px-4 py-2">
          <Activity className="w-4 h-4 mr-2 animate-pulse" />
          LIVE
        </Badge>
      </div>

      {/* Main Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Gas Level */}
        <Card
          className="bg-gradient-to-br from-yellow-950 to-slate-900 border-yellow-800 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/sensors")}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-yellow-400 flex items-center gap-2">
              <Wind className="w-4 h-4" />
              Gas Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <p className="text-4xl text-white mb-1">680</p>
              <p className="text-yellow-400">PPM</p>
              <Badge className="mt-3 bg-yellow-600 text-white">Warning</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Temperature */}
        <Card
          className="bg-gradient-to-br from-green-950 to-slate-900 border-green-800 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/sensors")}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-green-400 flex items-center gap-2">
              <Flame className="w-4 h-4" />
              Temperature
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <p className="text-4xl text-white mb-1">28</p>
              <p className="text-green-400">°C</p>
              <Badge className="mt-3 bg-green-600 text-white">Normal</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Fire Status */}
        <Card
          className="bg-gradient-to-br from-green-950 to-slate-900 border-green-800 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/alerts")}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-green-400 flex items-center gap-2">
              <Flame className="w-4 h-4" />
              Fire Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl text-white mb-1">Safe</p>
                <p className="text-green-400 text-sm">No fire detected</p>
              </div>
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
          </CardContent>
        </Card>

        {/* Fault Status */}
        <Card
          className="bg-gradient-to-br from-yellow-950 to-slate-900 border-yellow-800 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => navigate("/prediction")}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-yellow-400 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              Fault Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl text-white mb-1">Warning</p>
                <p className="text-yellow-400 text-sm">1 fault detected</p>
              </div>
              <AlertTriangle className="w-12 h-12 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">Alerts Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-slate-950 rounded-lg border border-slate-800">
                <p className="text-3xl text-white mb-2">8</p>
                <p className="text-slate-400 text-sm">Total Alerts</p>
              </div>
              <div className="text-center p-4 bg-red-950/20 rounded-lg border border-red-800">
                <p className="text-3xl text-white mb-2">3</p>
                <p className="text-red-400 text-sm">Critical Alerts</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white">System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-lg">
                <span className="text-slate-300">Gas Sensors</span>
                <Badge className="bg-green-600">Online</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-lg">
                <span className="text-slate-300">Temperature Sensors</span>
                <Badge className="bg-green-600">Online</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-lg">
                <span className="text-slate-300">ML Detection</span>
                <Badge className="bg-yellow-600">Warning</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Live Log Feed */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">Recent Activity</CardTitle>
          <button
            onClick={() => navigate("/logs")}
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            View All →
          </button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {recentLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 bg-slate-800 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <span className={`text-sm ${log.color}`}>[{log.type}]</span>
                    <span className="text-sm text-slate-300 ml-2">{log.message}</span>
                  </div>
                  <span className="text-xs text-slate-500">{log.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          onClick={() => navigate("/sensors")}
          className="p-6 bg-slate-900 border-2 border-slate-800 rounded-lg hover:border-blue-600 transition-all text-center"
        >
          <Activity className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <p className="text-white">Live Sensors</p>
        </button>
        <button
          onClick={() => navigate("/logs")}
          className="p-6 bg-slate-900 border-2 border-slate-800 rounded-lg hover:border-blue-600 transition-all text-center"
        >
          <XCircle className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-white">View Logs</p>
        </button>
        <button
          onClick={() => navigate("/prediction")}
          className="p-6 bg-slate-900 border-2 border-slate-800 rounded-lg hover:border-blue-600 transition-all text-center"
        >
          <AlertTriangle className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <p className="text-white">ML Analysis</p>
        </button>
        <button
          onClick={() => navigate("/reports")}
          className="p-6 bg-slate-900 border-2 border-slate-800 rounded-lg hover:border-blue-600 transition-all text-center"
        >
          <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <p className="text-white">Reports</p>
        </button>
      </div>
    </div>
  );
}
