import { useState } from "react";
import { Brain, LayoutDashboard, Calendar } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ContentQualityMetrics } from "./ContentQualityMetrics";
import { DigitalDietMetrics } from "./DigitalDietMetrics";
import { DoomscrollingAnalytics } from "./DoomscrollingAnalytics";
import { BreakMetrics } from "./BreakMetrics";
import { TrendAnalytics } from "./TrendAnalytics";
import { AISummary } from "./AISummary";

export function DigitalDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                <Brain className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Digital Wellbeing Dashboard
                </h1>
                <p className="text-sm text-slate-600">
                  Monitor your content consumption & mental health patterns
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Calendar className="h-4 w-4" />
              <span>Week of Feb 17-23, 2026</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="space-y-6"
        >
          <TabsList className="bg-white p-1 shadow-sm border border-slate-200">
            <TabsTrigger value="overview" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="diet" className="gap-2">
              Digital Diet
            </TabsTrigger>
            <TabsTrigger value="doomscrolling" className="gap-2">
              Doomscrolling
            </TabsTrigger>
            <TabsTrigger value="breaks" className="gap-2">
              Breaks
            </TabsTrigger>
            <TabsTrigger value="trends" className="gap-2">
              Trends
            </TabsTrigger>
            <TabsTrigger value="insights" className="gap-2">
              <Brain className="h-4 w-4" />
              AI Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <ContentQualityMetrics />
            <DigitalDietMetrics />
          </TabsContent>

          <TabsContent value="diet" className="space-y-8">
            <DigitalDietMetrics />
          </TabsContent>

          <TabsContent value="doomscrolling" className="space-y-8">
            <DoomscrollingAnalytics />
          </TabsContent>

          <TabsContent value="breaks" className="space-y-8">
            <BreakMetrics />
          </TabsContent>

          <TabsContent value="trends" className="space-y-8">
            <TrendAnalytics />
          </TabsContent>

          <TabsContent value="insights" className="space-y-8">
            <AISummary />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <p>
              © 2026 Digital Wellbeing Analytics. All data is private and
              secure.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-blue-600 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                Settings
              </a>
              <a href="#" className="hover:text-blue-600 transition-colors">
                Help
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
