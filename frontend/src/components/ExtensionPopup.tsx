import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Shield, AlertTriangle, CheckCircle2, Eye, EyeOff, TrendingUp, Settings, X } from "lucide-react";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";

export function ExtensionPopup() {
  const [analyzing, setAnalyzing] = useState(false);
  const [currentComment, setCurrentComment] = useState<any>(null);
  const [stats, setStats] = useState({ total: 0, blocked: 0, allowed: 0 });

  // Simulate comment analysis
  const mockComments = [
    {
      text: "This is such a stupid post, you're an idiot!",
      toxicity: 0.92,
      severity: "high",
      label: "Highly Toxic",
      action: "blur",
      emotions: ["anger", "insult"],
      color: "red"
    },
    {
      text: "I respectfully disagree with your opinion here.",
      toxicity: 0.05,
      severity: "safe",
      label: "Safe",
      action: "allow",
      emotions: ["neutral"],
      color: "green"
    },
    {
      text: "This is kind of annoying tbh",
      toxicity: 0.35,
      severity: "low",
      label: "Mild Negativity",
      action: "alert",
      emotions: ["mild frustration"],
      color: "yellow"
    },
    {
      text: "You don't know what you're talking about, seriously.",
      toxicity: 0.68,
      severity: "medium",
      label: "Moderate Toxicity",
      action: "blur",
      emotions: ["dismissive", "hostile"],
      color: "orange"
    }
  ];

  const analyzeNewComment = () => {
    setAnalyzing(true);
    setTimeout(() => {
      const randomComment = mockComments[Math.floor(Math.random() * mockComments.length)];
      setCurrentComment(randomComment);
      setAnalyzing(false);
      
      // Update stats
      setStats(prev => ({
        total: prev.total + 1,
        blocked: prev.blocked + (randomComment.action === "blur" ? 1 : 0),
        allowed: prev.allowed + (randomComment.action === "allow" ? 1 : 0)
      }));
    }, 1500);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "text-red-600 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900";
      case "medium": return "text-orange-600 bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900";
      case "low": return "text-yellow-600 bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900";
      default: return "text-green-600 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-900";
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case "blur": return <EyeOff className="w-4 h-4" />;
      case "alert": return <AlertTriangle className="w-4 h-4" />;
      default: return <CheckCircle2 className="w-4 h-4" />;
    }
  };

  useEffect(() => {
    // Simulate initial comment
    analyzeNewComment();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <Card className="shadow-2xl overflow-hidden">
          {/* Header */}
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <CardTitle className="text-lg">ToxiGuard</CardTitle>
                  <p className="text-xs text-blue-100">Real-time Protection Active</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-4 space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-muted rounded-lg p-3 text-center">
                <div className="text-xl text-blue-600">{stats.total}</div>
                <div className="text-xs text-muted-foreground">Analyzed</div>
              </div>
              <div className="bg-muted rounded-lg p-3 text-center">
                <div className="text-xl text-red-600">{stats.blocked}</div>
                <div className="text-xs text-muted-foreground">Blocked</div>
              </div>
              <div className="bg-muted rounded-lg p-3 text-center">
                <div className="text-xl text-green-600">{stats.allowed}</div>
                <div className="text-xs text-muted-foreground">Safe</div>
              </div>
            </div>

            <Separator />

            {/* Current Analysis */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm">Latest Detection</span>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={analyzeNewComment}
                  disabled={analyzing}
                >
                  {analyzing ? "Analyzing..." : "Scan New"}
                </Button>
              </div>

              <AnimatePresence mode="wait">
                {analyzing ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Shield className="w-5 h-5 text-blue-600" />
                      </motion.div>
                      <div className="flex-1">
                        <p className="text-sm">Analyzing comment...</p>
                        <Progress value={66} className="h-1 mt-2" />
                      </div>
                    </div>
                  </motion.div>
                ) : currentComment ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-3"
                  >
                    {/* Comment Text */}
                    <div className={`p-4 rounded-lg border-2 ${getSeverityColor(currentComment.severity)}`}>
                      <div className="flex items-start gap-2 mb-2">
                        <Badge 
                          variant="outline" 
                          className={`${getSeverityColor(currentComment.severity)} border-current`}
                        >
                          {currentComment.label}
                        </Badge>
                      </div>
                      <p className={`text-sm ${currentComment.action === "blur" ? "blur-sm select-none" : ""}`}>
                        {currentComment.text}
                      </p>
                    </div>

                    {/* Toxicity Score */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Toxicity Score</span>
                        <span className={`font-semibold ${
                          currentComment.toxicity > 0.7 ? "text-red-600" :
                          currentComment.toxicity > 0.4 ? "text-orange-600" :
                          currentComment.toxicity > 0.2 ? "text-yellow-600" :
                          "text-green-600"
                        }`}>
                          {(currentComment.toxicity * 100).toFixed(0)}%
                        </span>
                      </div>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      >
                        <Progress 
                          value={currentComment.toxicity * 100} 
                          className="h-2"
                        />
                      </motion.div>
                    </div>

                    {/* Detected Emotions */}
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Detected Emotions</p>
                      <div className="flex flex-wrap gap-1">
                        {currentComment.emotions.map((emotion: string, idx: number) => (
                          <motion.div
                            key={idx}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                          >
                            <Badge variant="secondary" className="text-xs">
                              {emotion}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Suggested Action */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="bg-muted rounded-lg p-3 border border-border"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {getActionIcon(currentComment.action)}
                        <span className="text-sm">Suggested Action</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {currentComment.action === "blur" 
                          ? "Comment has been blurred to protect you from harmful content"
                          : currentComment.action === "alert"
                          ? "Proceed with caution - mild negativity detected"
                          : "This comment is safe to view"}
                      </p>
                    </motion.div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {currentComment.action === "blur" && (
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-2" />
                          Reveal
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="flex-1">
                        Report
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <X className="w-4 h-4 mr-2" />
                        Dismiss
                      </Button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Separator />

            {/* Settings Toggle */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm">Auto-blur toxic comments</p>
                  <p className="text-xs text-muted-foreground">Automatically hide harmful content</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm">Real-time scanning</p>
                  <p className="text-xs text-muted-foreground">Analyze comments as you browse</p>
                </div>
                <Switch defaultChecked />
              </div>
            </div>

            {/* Footer */}
            <Button className="w-full bg-blue-600 hover:bg-blue-700" size="sm">
              <TrendingUp className="w-4 h-4 mr-2" />
              Open Full Dashboard
            </Button>
          </CardContent>
        </Card>

        {/* Floating indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 px-4 py-2 rounded-full text-sm">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-2 h-2 bg-green-600 rounded-full" />
            </motion.div>
            Protection Active
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
