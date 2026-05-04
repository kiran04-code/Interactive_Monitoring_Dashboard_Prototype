import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import { Wind, Flame, AlertTriangle, TrendingUp } from "lucide-react";

export function Sensors() {
  const gasData = [
    { time: "10:00", ppm: 250 },
    { time: "10:10", ppm: 300 },
    { time: "10:20", ppm: 420 },
    { time: "10:30", ppm: 550 },
    { time: "10:40", ppm: 680 },
    { time: "10:50", ppm: 720 },
  ];

  const tempData = [
    { time: "10:00", temp: 24 },
    { time: "10:10", temp: 25 },
    { time: "10:20", temp: 26 },
    { time: "10:30", temp: 27 },
    { time: "10:40", temp: 28 },
    { time: "10:50", temp: 28 },
  ];

  const GAS_DANGER_THRESHOLD = 700;
  const TEMP_FIRE_THRESHOLD = 80;

  const gasStatus = gasData[gasData.length - 1].ppm >= GAS_DANGER_THRESHOLD ? "Danger" :
                    gasData[gasData.length - 1].ppm >= 500 ? "Warning" : "Normal";

  const tempStatus = tempData[tempData.length - 1].temp >= TEMP_FIRE_THRESHOLD ? "Fire" :
                     tempData[tempData.length - 1].temp >= 50 ? "Warning" : "Normal";

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal": return "bg-green-600";
      case "Warning": return "bg-yellow-600";
      case "Danger":
      case "Fire": return "bg-red-600";
      default: return "bg-slate-600";
    }
  };

  const getStatusBorder = (status: string) => {
    switch (status) {
      case "Normal": return "border-green-600";
      case "Warning": return "border-yellow-600";
      case "Danger":
      case "Fire": return "border-red-600";
      default: return "border-slate-600";
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">Live Sensor Monitoring</h1>
        <p className="text-slate-400">Real-time gas and temperature tracking</p>
      </div>

      {/* Current Readings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gas Level Card */}
        <Card className={`bg-slate-900 border-2 ${getStatusBorder(gasStatus)}`}>
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Wind className="w-5 h-5" />
                Gas Level (LPG/CO)
              </span>
              <Badge className={`${getStatusColor(gasStatus)} text-white`}>
                {gasStatus}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 mb-4">
              <p className="text-6xl text-white">{gasData[gasData.length - 1].ppm}</p>
              <p className="text-2xl text-slate-400 mb-2">PPM</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Threshold (Danger)</span>
                <span className="text-red-400">&gt; {GAS_DANGER_THRESHOLD} PPM</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Current Status</span>
                <span className={
                  gasStatus === "Normal" ? "text-green-400" :
                  gasStatus === "Warning" ? "text-yellow-400" :
                  "text-red-400"
                }>
                  {gasStatus === "Danger" ? "⚠️ Gas Leak Detected" :
                   gasStatus === "Warning" ? "⚠️ Elevated Levels" :
                   "✓ Safe"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Temperature Card */}
        <Card className={`bg-slate-900 border-2 ${getStatusBorder(tempStatus)}`}>
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Flame className="w-5 h-5" />
                Temperature
              </span>
              <Badge className={`${getStatusColor(tempStatus)} text-white`}>
                {tempStatus}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 mb-4">
              <p className="text-6xl text-white">{tempData[tempData.length - 1].temp}</p>
              <p className="text-2xl text-slate-400 mb-2">°C</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Threshold (Fire)</span>
                <span className="text-red-400">&gt; {TEMP_FIRE_THRESHOLD}°C</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Current Status</span>
                <span className={
                  tempStatus === "Normal" ? "text-green-400" :
                  tempStatus === "Warning" ? "text-yellow-400" :
                  "text-red-400"
                }>
                  {tempStatus === "Fire" ? "🔥 Fire Detected" :
                   tempStatus === "Warning" ? "⚠️ High Temperature" :
                   "✓ Normal"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gas Level Chart */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Gas Concentration Over Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={gasData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: 'PPM', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <ReferenceLine
                y={GAS_DANGER_THRESHOLD}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{ value: 'Danger', fill: '#ef4444', position: 'right' }}
              />
              <ReferenceLine
                y={500}
                stroke="#eab308"
                strokeDasharray="3 3"
                label={{ value: 'Warning', fill: '#eab308', position: 'right' }}
              />
              <Line
                type="monotone"
                dataKey="ppm"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 4 }}
                id="gas-line"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Temperature Chart */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Temperature Over Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" label={{ value: '°C', angle: -90, position: 'insideLeft', fill: '#94a3b8' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "#f1f5f9" }}
              />
              <ReferenceLine
                y={TEMP_FIRE_THRESHOLD}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{ value: 'Fire', fill: '#ef4444', position: 'right' }}
              />
              <ReferenceLine
                y={50}
                stroke="#eab308"
                strokeDasharray="3 3"
                label={{ value: 'Warning', fill: '#eab308', position: 'right' }}
              />
              <Line
                type="monotone"
                dataKey="temp"
                stroke="#f97316"
                strokeWidth={3}
                dot={{ fill: '#f97316', r: 4 }}
                id="temp-line"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Status Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-green-950/20 border-green-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">✓</span>
              </div>
              <p className="text-green-400 mb-1">Normal</p>
              <p className="text-sm text-slate-400">Safe operating range</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-950/20 border-yellow-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <p className="text-yellow-400 mb-1">Warning</p>
              <p className="text-sm text-slate-400">Elevated levels detected</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-950/20 border-red-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Flame className="w-8 h-8" />
              </div>
              <p className="text-red-400 mb-1">Danger</p>
              <p className="text-sm text-slate-400">Critical threshold exceeded</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
