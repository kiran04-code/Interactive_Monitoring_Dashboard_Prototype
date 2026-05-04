import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function Reports() {
  const gasDataTrend = [
    { date: "May 1", gas: 320 },
    { date: "May 2", gas: 450 },
    { date: "May 3", gas: 680 },
  ];

  const tempDataTrend = [
    { date: "May 1", temp: 26 },
    { date: "May 2", temp: 27 },
    { date: "May 3", temp: 28 },
  ];

  const faultFrequencyData = [
    { date: "May 1", fires: 0, gasLeaks: 1, faults: 2 },
    { date: "May 2", fires: 0, gasLeaks: 0, faults: 1 },
    { date: "May 3", fires: 1, gasLeaks: 2, faults: 3 },
  ];

  const distributionData = [
    { name: "INFO", count: 1180 },
    { name: "WARNING", count: 52 },
    { name: "ERROR", count: 15 },
  ];

  const performanceMetrics = [
    { metric: "Accuracy", value: 94.2 },
    { metric: "Precision", value: 91.8 },
    { metric: "Recall", value: 89.5 },
    { metric: "F1-Score", value: 90.6 },
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">Reports & Analytics</h1>
        <p className="text-slate-400">System performance metrics and analysis</p>
      </div>

      {/* Gas Trend Chart */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Gas Concentration Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={gasDataTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: 'PPM', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="gas"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Gas Level (PPM)"
                id="line-gas"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Temperature Trend Chart */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Temperature Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tempDataTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: '°C', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#f97316"
                strokeWidth={2}
                name="Temperature (°C)"
                id="line-temp"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Fault Frequency Chart */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Fault Frequency Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={faultFrequencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Legend />
              <Bar dataKey="fires" fill="#ef4444" name="Fire Alerts" />
              <Bar dataKey="gasLeaks" fill="#eab308" name="Gas Leaks" />
              <Bar dataKey="faults" fill="#f97316" name="System Faults" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Distribution Chart */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Log Type Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={distributionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <Bar dataKey="count" fill="#3b82f6" id="bar-count" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* ML Model Performance Metrics */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">ML Model Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {performanceMetrics.map((item) => (
              <div
                key={item.metric}
                className="bg-slate-950 p-6 rounded-lg border border-slate-800 text-center"
              >
                <p className="text-slate-400 text-sm mb-2">{item.metric}</p>
                <p className="text-4xl text-white">{item.value}%</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-lg">Total Faults</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-white">6</p>
            <p className="text-sm text-slate-400 mt-2">Last 3 days</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-lg">Total Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-white">8</p>
            <p className="text-sm text-slate-400 mt-2">Active + Resolved</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-lg">Fire Incidents</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-white">1</p>
            <p className="text-sm text-slate-400 mt-2">Last 3 days</p>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-lg">Gas Leaks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-white">3</p>
            <p className="text-sm text-slate-400 mt-2">Last 3 days</p>
          </CardContent>
        </Card>
      </div>

      {/* System Health Overview */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">System Health Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">CPU Usage</span>
                <span className="text-white">45%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "45%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Memory Usage</span>
                <span className="text-white">68%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full" style={{ width: "68%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Network Latency</span>
                <span className="text-white">32ms</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: "20%" }}></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
