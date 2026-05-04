import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { AlertTriangle, Clock, Cpu } from "lucide-react";

export function Alerts() {
  const alerts = [
    {
      id: 1,
      type: "CRITICAL",
      title: "🔥 Fire Alert - Smoke Detected",
      description: "Smoke detector activated in Zone A with rapid temperature increase to 65°C. Emergency response required.",
      timestamp: "2026-05-03 10:45:18",
      deviceId: "Zone-A",
      status: "Active",
    },
    {
      id: 2,
      type: "CRITICAL",
      title: "⚠️ Gas Leak Alert - LPG",
      description: "Critical LPG gas concentration detected at 720 PPM, exceeding danger threshold of 700 PPM",
      timestamp: "2026-05-03 10:50:33",
      deviceId: "ESP32-001",
      status: "Active",
    },
    {
      id: 3,
      type: "CRITICAL",
      title: "❌ System Fault - Sensor Failure",
      description: "Gas sensor calibration drift detected by ML model. Sensor showing inconsistent readings requiring maintenance.",
      timestamp: "2026-05-03 10:48:15",
      deviceId: "ESP32-001",
      status: "Active",
    },
    {
      id: 4,
      type: "WARNING",
      title: "⚠️ Elevated Gas Levels",
      description: "Gas concentration at 680 PPM approaching danger threshold, continuous monitoring active",
      timestamp: "2026-05-03 10:43:22",
      deviceId: "ESP32-001",
      status: "Monitoring",
    },
    {
      id: 5,
      type: "WARNING",
      title: "⚠️ Temperature Warning",
      description: "Temperature rising steadily, currently at 45°C in Zone A",
      timestamp: "2026-05-03 10:40:05",
      deviceId: "Zone-A",
      status: "Resolved",
    },
    {
      id: 6,
      type: "WARNING",
      title: "⚠️ CO Detection",
      description: "Carbon monoxide levels at 42 PPM detected, below critical threshold",
      timestamp: "2026-05-03 10:35:42",
      deviceId: "Zone-B",
      status: "Monitoring",
    },
  ];

  const getAlertStyle = (type: string) => {
    switch (type) {
      case "CRITICAL":
        return {
          border: "border-red-600",
          bg: "bg-red-950/20",
          badge: "bg-red-600",
          icon: "text-red-400",
        };
      case "WARNING":
        return {
          border: "border-yellow-600",
          bg: "bg-yellow-950/20",
          badge: "bg-yellow-600",
          icon: "text-yellow-400",
        };
      default:
        return {
          border: "border-slate-600",
          bg: "bg-slate-950/20",
          badge: "bg-slate-600",
          icon: "text-slate-400",
        };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-red-600";
      case "Monitoring": return "bg-yellow-600";
      case "Resolved": return "bg-green-600";
      default: return "bg-slate-600";
    }
  };

  const criticalCount = alerts.filter(a => a.type === "CRITICAL").length;
  const warningCount = alerts.filter(a => a.type === "WARNING").length;

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">Alerts</h1>
        <p className="text-slate-400">System alerts and fault notifications</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Alerts</p>
                <p className="text-3xl text-white mt-1">{alerts.length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-red-950/20 border-red-800">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-400 text-sm">Critical</p>
                <p className="text-3xl text-white mt-1">{criticalCount}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-yellow-950/20 border-yellow-800">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-400 text-sm">Warnings</p>
                <p className="text-3xl text-white mt-1">{warningCount}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerts List */}
      <Card className="bg-slate-900 border-slate-800">
        <CardHeader>
          <CardTitle className="text-white">Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => {
              const style = getAlertStyle(alert.type);
              return (
                <div
                  key={alert.id}
                  className={`p-5 rounded-lg border-2 ${style.border} ${style.bg} transition-all hover:scale-[1.01]`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <AlertTriangle className={`w-6 h-6 flex-shrink-0 ${style.icon}`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-white">{alert.title}</h3>
                          <Badge className={`${style.badge} text-white`}>
                            {alert.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-300 mb-3">
                          {alert.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{alert.timestamp}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Cpu className="w-3 h-3" />
                            <span>{alert.deviceId}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Badge className={`${getStatusColor(alert.status)} text-white`}>
                      {alert.status}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
