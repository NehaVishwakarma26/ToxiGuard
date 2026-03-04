import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Brain, AlertTriangle, TrendingUp, Lightbulb, Sparkles } from 'lucide-react';
import { aiSummary } from '../data/mockData';

export function AISummary() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold mb-1">AI-Generated Insights</h2>
        <p className="text-sm text-slate-500">
          Intelligent analysis of your digital wellbeing patterns
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Behavioral Summary */}
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-blue-100">
                <Brain className="h-5 w-5 text-blue-600" />
              </div>
              <CardTitle>Weekly Behavioral Summary</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 leading-relaxed">{aiSummary.behavioralSummary}</p>
          </CardContent>
        </Card>

        {/* Risky Patterns */}
        <Card className="border-l-4 border-l-red-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <CardTitle>Risky Usage Patterns Identified</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {aiSummary.riskyPatterns.map((pattern, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
                  <span className="text-slate-700 leading-relaxed">{pattern}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Positive Highlights */}
        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-emerald-100">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
              </div>
              <CardTitle>Positive Behavior Highlights</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {aiSummary.positiveHighlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                  <span className="text-slate-700 leading-relaxed">{highlight}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Suggested Improvements */}
        <Card className="border-l-4 border-l-amber-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-full bg-amber-100">
                <Lightbulb className="h-5 w-5 text-amber-600" />
              </div>
              <CardTitle>Suggested Improvements</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {aiSummary.suggestedImprovements.map((improvement, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                    <span className="text-xs font-bold text-amber-700">{index + 1}</span>
                  </div>
                  <span className="text-slate-700 leading-relaxed">{improvement}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Action Button */}
        <Card className="bg-gradient-to-br from-purple-500 to-blue-600 text-white">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-full bg-white/20 backdrop-blur">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Ready to improve?</h3>
                  <p className="text-sm text-purple-100">
                    Apply these insights and track your progress next week
                  </p>
                </div>
              </div>
              <button className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors">
                Create Action Plan
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
