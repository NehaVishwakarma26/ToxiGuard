import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Settings,
  MessageSquare,
  AlertTriangle,
  Shield,
  TrendingUp,
  TrendingDown,
  Smile,
  Frown,
  Meh,
  Calendar,
} from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import {
  getplatformDistribution,
  getSummary,
  getTopToxicComments,
  getWeeklyStats,
} from "../services/dashboardApi";

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [dashboardData, setDashboardData] = useState(null);
  const [platformData, setPlatformData] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [topToxicComments, setTopToxicComments] = useState([]);
  useEffect(() => {
    // Fetch dashboard summary data
    getSummary()
      .then((data) => setDashboardData(data))
      .catch((err) => console.error(err));

    getWeeklyStats()
      .then((data) => setWeeklyData(data))
      .catch((err) => console.error(err));

    getplatformDistribution()
      .then((data) => setPlatformData(data.platformDistribution))
      .catch((err) => console.error(err));

    getTopToxicComments()
      .then((data) => setTopToxicComments(data))
      .catch((err) => console.error(err));
  }, []);
  const COLORS = ["#3b82f6", "#22c55e", "#f97316", "#ef4444"];

  const severityData = platformData?.map((item: any, index: number) => ({
    name: item.platform,
    value: item.comments,
    color: COLORS[index % COLORS.length],
  }));
  const mostToxic = platformData.reduce(
    (max, item) => {
      const rate = (item.toxicComments / item.comments) * 100;

      if (rate > max.rate) {
        return { platform: item.platform, rate };
      }
      return max;
    },
    { platform: "", rate: 0 },
  );
  // Mock data

  const emotionData = [
    { name: "Positive", value: 65, icon: Smile, color: "text-green-600" },
    { name: "Neutral", value: 24, icon: Meh, color: "text-yellow-600" },
    { name: "Negative", value: 11, icon: Frown, color: "text-red-600" },
  ];

  const recentAlerts = [
    {
      id: 1,
      text: "Highly toxic comment detected on Instagram",
      severity: "high",
      time: "2 min ago",
      platform: "Instagram",
    },
    {
      id: 2,
      text: "Moderate toxicity on Twitter thread",
      severity: "medium",
      time: "15 min ago",
      platform: "Twitter",
    },
    {
      id: 3,
      text: "Potential harassment detected on Facebook",
      severity: "high",
      time: "1 hour ago",
      platform: "Facebook",
    },
    {
      id: 4,
      text: "Low severity negativity on YouTube",
      severity: "low",
      time: "2 hours ago",
      platform: "YouTube",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400";
      case "medium":
        return "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-400";
      case "low":
        return "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-950/30 dark:text-yellow-400";
      default:
        return "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/30 dark:text-green-400";
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="hidden lg:block w-64 border-r border-border bg-card p-6"
      >
        <div className="space-y-2">
          <Button
            variant={activeTab === "overview" ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => setActiveTab("overview")}
          >
            <LayoutDashboard className="mr-2 h-4 w-4" />
            Dashboard
          </Button>
          <Button
            variant={activeTab === "analytics" ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => setActiveTab("analytics")}
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            Analytics
          </Button>
          <Button
            variant={activeTab === "reports" ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => setActiveTab("reports")}
          >
            <FileText className="mr-2 h-4 w-4" />
            Reports
          </Button>
          <Button
            variant={activeTab === "settings" ? "default" : "ghost"}
            className="w-full justify-start"
            onClick={() => setActiveTab("settings")}
          >
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </Button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-900">
          <Shield className="w-8 h-8 text-blue-600 mb-2" />
          <h4 className="mb-2">Protection Active</h4>
          <p className="text-sm text-muted-foreground mb-3">
            Your browsing is protected 24/7
          </p>
          <div className="text-xs text-muted-foreground">
            Last scan: Just now
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's your protection summary.
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Total Comments</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl mb-1">
                    {dashboardData?.totalComments || 0}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <TrendingUp className="h-3 w-3 text-green-600" />
                    <span className="text-green-600">12.5%</span> from last week
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-red-200 dark:border-red-900">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Toxic Comments</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-red-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl mb-1 text-red-600">
                    {dashboardData?.toxicComments || 0}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <TrendingDown className="h-3 w-3 text-green-600" />
                    <span className="text-green-600">3.2%</span> decrease
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-orange-200 dark:border-orange-900">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Most Toxic Platform</CardTitle>
                  <Shield className="h-4 w-4 text-orange-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl mb-1 text-orange-600 mt-1">
                    {mostToxic?.platform}
                  </div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span className="text-muted-foreground">
                      {mostToxic?.rate.toFixed(2)}% toxicity rate
                    </span>
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-green-200 dark:border-green-900">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm">Safety Score</CardTitle>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl mb-1 text-green-600">
                    {100 - dashboardData?.toxicityPercentage.toFixed(2)}%
                  </div>
                  <Progress value={90.5} className="h-2" />
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Charts Section */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Activity</CardTitle>
                  <CardDescription>
                    Comment analysis over the past 7 days
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Legend />
                      <Bar
                        dataKey="safe"
                        fill="#22c55e"
                        radius={[4, 4, 0, 0]}
                      />
                      <Bar
                        dataKey="toxic"
                        fill="#ef4444"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Platform Distribution</CardTitle>
                  <CardDescription>
                    Comments categorized by platform
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={severityData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Emotion Analysis & Recent Alerts */}
          <div className="grid lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Emotion Analysis</CardTitle>
                  <CardDescription>
                    Sentiment breakdown of interactions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {emotionData.map((emotion, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <emotion.icon
                            className={`w-5 h-5 ${emotion.color}`}
                          />
                          <span>{emotion.name}</span>
                        </div>
                        <span className={emotion.color}>{emotion.value}%</span>
                      </div>
                      <Progress value={emotion.value} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle>Recent Alerts</CardTitle>
                  <CardDescription>Latest toxicity detections</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {topToxicComments.map((comment) => (
                    <motion.div
                      key={comment.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-3 rounded-lg border ${getSeverityColor(comment.toxicPercentage)}`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <p className="text-sm flex-1">{comment.text}</p>
                        <Badge variant="outline" className="ml-2 text-xs">
                          {comment.platform}
                        </Badge>
                      </div>
                      <div className="text-xs opacity-70">{comment.time}</div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Activity Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-6"
          >
            <Card>
              <CardHeader>
                <CardTitle>Protection Timeline</CardTitle>
                <CardDescription>Your safety metrics over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="total"
                      stroke="#3b82f6"
                      strokeWidth={2}
                    />
                    <Line
                      type="monotone"
                      dataKey="toxic"
                      stroke="#ef4444"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
