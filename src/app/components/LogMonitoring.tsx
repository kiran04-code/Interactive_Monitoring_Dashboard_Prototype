import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Search, Filter } from "lucide-react";

type LogType = "ALL" | "INFO" | "WARNING" | "ERROR";

export function LogMonitoring() {
  const [filter, setFilter] = useState<LogType>("ALL");
  const [search, setSearch] = useState("");

  const allLogs = [
    { id: 1, type: "INFO", message: "System initialized - All sensors operational", time: "2026-05-03 10:30:00", device: "ESP32-001" },
    { id: 2, type: "INFO", message: "Gas sensors calibrated successfully", time: "2026-05-03 10:30:15", device: "ESP32-001" },
    { id: 3, type: "INFO", message: "Temperature sensor active: 24°C", time: "2026-05-03 10:30:18", device: "ESP32-001" },
    { id: 4, type: "INFO", message: "Smoke detector initialized", time: "2026-05-03 10:30:20", device: "Zone-A" },
    { id: 5, type: "WARNING", message: "Gas level rising: 500 PPM", time: "2026-05-03 10:35:42", device: "ESP32-001" },
    { id: 6, type: "INFO", message: "Temperature normal: 26°C", time: "2026-05-03 10:36:01", device: "ESP32-001" },
    { id: 7, type: "WARNING", message: "LPG concentration: 680 PPM approaching threshold", time: "2026-05-03 10:43:22", device: "ESP32-001" },
    { id: 8, type: "ERROR", message: "Smoke detected in Zone A", time: "2026-05-03 10:45:18", device: "Zone-A" },
    { id: 9, type: "WARNING", message: "Temperature rising: 45°C", time: "2026-05-03 10:46:05", device: "Zone-A" },
    { id: 10, type: "WARNING", message: "Sensor inconsistency detected", time: "2026-05-03 10:48:15", device: "ESP32-001" },
    { id: 11, type: "ERROR", message: "Critical gas level: 720 PPM - Gas leak detected", time: "2026-05-03 10:50:33", device: "ESP32-001" },
    { id: 12, type: "ERROR", message: "System fault: Gas sensor calibration drift", time: "2026-05-03 10:51:12", device: "ESP32-001" },
  ];

  const getLogColor = (type: string) => {
    switch (type) {
      case "INFO": return "text-blue-400 bg-blue-950 border-blue-800";
      case "WARNING": return "text-yellow-400 bg-yellow-950 border-yellow-800";
      case "ERROR": return "text-red-400 bg-red-950 border-red-800";
      default: return "text-slate-400 bg-slate-950 border-slate-800";
    }
  };

  const filteredLogs = allLogs.filter((log) => {
    const matchesFilter = filter === "ALL" || log.type === filter;
    const matchesSearch = log.message.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">Log Monitoring</h1>
        <p className="text-slate-400">Real-time system logs and diagnostics</p>
      </div>

      {/* Filters and Search */}
      <Card className="bg-slate-900 border-slate-800">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="Search logs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 bg-slate-800 border-slate-700 text-white"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2 items-center">
              <Filter className="w-4 h-4 text-slate-500" />
              {(["ALL", "INFO", "WARNING", "ERROR"] as LogType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    filter === type
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Log List */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-white">System Logs</CardTitle>
          <Badge className="bg-slate-800 text-slate-300">
            {filteredLogs.length} logs
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className={`p-4 rounded-lg border ${getLogColor(log.type)} transition-all hover:scale-[1.01]`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-3">
                      <Badge className={`${
                        log.type === "INFO" ? "bg-blue-600" :
                        log.type === "WARNING" ? "bg-yellow-600" :
                        "bg-red-600"
                      } text-white`}>
                        {log.type}
                      </Badge>
                      <span className="text-white">{log.message}</span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>{log.time}</span>
                      <span>•</span>
                      <span>Device: {log.device}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
