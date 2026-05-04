import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Brain, Activity, TrendingUp, AlertCircle } from "lucide-react";
import { Progress } from "./ui/progress";

export function MLPrediction() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    status: "Normal" | "Warning" | "Fault";
    confidence: number;
    details: string;
  } | null>(null);

  const handleAnalysis = () => {
    setIsAnalyzing(true);
    setResult(null);

    // Simulate ML analysis
    setTimeout(() => {
      setResult({
        status: "Warning",
        confidence: 92,
        details: "System fault pattern detected in sensor data. Gas sensor readings show inconsistent behavior with potential calibration drift.",
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  const recentLogs = [
    "[INFO] System initialized successfully",
    "[INFO] Gas sensor calibration complete",
    "[WARNING] Gas level elevated: 680 PPM",
    "[INFO] Temperature normal: 28°C",
    "[ERROR] Smoke detected in Zone A",
    "[WARNING] Sensor inconsistency detected",
    "[WARNING] LPG concentration rising",
    "[INFO] Temperature sensor online",
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Normal": return "bg-green-600";
      case "Warning": return "bg-yellow-600";
      case "Fault": return "bg-red-600";
      default: return "bg-slate-600";
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl text-white mb-2">ML Fault Detection</h1>
        <p className="text-slate-400">Machine learning-based system fault analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Log Stream Input
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 space-y-2 max-h-64 overflow-y-auto">
              {recentLogs.map((log, index) => (
                <div key={index} className="text-sm text-slate-300 font-mono">
                  {log}
                </div>
              ))}
            </div>

            <div className="pt-2">
              <p className="text-sm text-slate-400 mb-3">
                {recentLogs.length} logs selected for analysis
              </p>
              <Button
                onClick={handleAnalysis}
                disabled={isAnalyzing}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {isAnalyzing ? (
                  <>
                    <Activity className="w-4 h-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4 mr-2" />
                    Run Analysis
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Prediction Output
            </CardTitle>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-6">
                {/* Status Badge */}
                <div className="text-center">
                  <Badge className={`${getStatusColor(result.status)} text-white text-lg px-6 py-2`}>
                    {result.status}
                  </Badge>
                </div>

                {/* Confidence Score */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Confidence Score</span>
                    <span className="text-white">{result.confidence}%</span>
                  </div>
                  <Progress value={result.confidence} className="h-3" />
                </div>

                {/* Visual Indicator */}
                <div className={`p-6 rounded-lg border-2 ${
                  result.status === "Normal" ? "border-green-600 bg-green-950/20" :
                  result.status === "Warning" ? "border-yellow-600 bg-yellow-950/20" :
                  "border-red-600 bg-red-950/20"
                }`}>
                  <div className="flex items-start gap-3">
                    <AlertCircle className={`w-6 h-6 flex-shrink-0 ${
                      result.status === "Normal" ? "text-green-400" :
                      result.status === "Warning" ? "text-yellow-400" :
                      "text-red-400"
                    }`} />
                    <div>
                      <h3 className="text-white mb-2">Analysis Details</h3>
                      <p className="text-sm text-slate-300">{result.details}</p>
                    </div>
                  </div>
                </div>

                {/* Model Info */}
                <div className="bg-slate-950 rounded-lg p-4 border border-slate-800">
                  <h4 className="text-white text-sm mb-3">Model Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Algorithm</span>
                      <span className="text-slate-300">Random Forest</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Accuracy</span>
                      <span className="text-slate-300">94.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Training Samples</span>
                      <span className="text-slate-300">10,547</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Brain className="w-16 h-16 text-slate-700 mb-4" />
                <p className="text-slate-400">
                  {isAnalyzing
                    ? "Analyzing log patterns..."
                    : "Click 'Run Analysis' to predict system status"}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-slate-400 text-sm mb-2">Model Accuracy</p>
              <p className="text-3xl text-white">94.2%</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-slate-400 text-sm mb-2">Precision</p>
              <p className="text-3xl text-white">91.8%</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-slate-900 border-slate-800">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-slate-400 text-sm mb-2">Recall</p>
              <p className="text-3xl text-white">89.5%</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
