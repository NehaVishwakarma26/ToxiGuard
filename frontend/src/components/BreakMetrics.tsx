import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Coffee, AlertCircle, Clock, Activity, CheckCircle } from 'lucide-react';
import { breakMetrics } from '../data/mockData';

export function BreakMetrics() {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getAcceptanceRateColor = (rate: number) => {
    if (rate >= 80) return 'text-emerald-600';
    if (rate >= 60) return 'text-blue-600';
    if (rate >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  const getAcceptanceRateBgColor = (rate: number) => {
    if (rate >= 80) return 'bg-emerald-100';
    if (rate >= 60) return 'bg-blue-100';
    if (rate >= 40) return 'bg-amber-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold mb-1">Break & Intervention Metrics</h2>
        <p className="text-sm text-slate-500">Track your break patterns and healthy usage</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Breaks Suggested */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Break Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-blue-100">
                <Coffee className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {breakMetrics.breaksSuggested}
                </div>
                <p className="text-xs text-slate-500">Triggered this week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sessions Exceeding Threshold */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Unhealthy Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-red-100">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {breakMetrics.sessionsExceedingThreshold}
                </div>
                <p className="text-xs text-slate-500">Exceeded healthy duration</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Longest Session Without Break */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Longest Session
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-amber-100">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {formatTime(breakMetrics.longestSessionWithoutBreak)}
                </div>
                <p className="text-xs text-slate-500">Without a break</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Average Continuous Usage */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Avg Continuous Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-purple-100">
                <Activity className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {formatTime(breakMetrics.averageContinuousUsage)}
                </div>
                <p className="text-xs text-slate-500">Per session</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Break Acceptance Rate */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Break Acceptance Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${getAcceptanceRateBgColor(breakMetrics.breakAcceptanceRate)}`}>
                  <CheckCircle className={`h-6 w-6 ${getAcceptanceRateColor(breakMetrics.breakAcceptanceRate)}`} />
                </div>
                <div>
                  <div className={`text-4xl font-bold ${getAcceptanceRateColor(breakMetrics.breakAcceptanceRate)}`}>
                    {breakMetrics.breakAcceptanceRate}%
                  </div>
                  <p className="text-sm text-slate-500">
                    {breakMetrics.breaksSuggested - Math.round(breakMetrics.breaksSuggested * breakMetrics.breakAcceptanceRate / 100)} suggestions ignored
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-slate-900 mb-1">
                  Accepted: {Math.round(breakMetrics.breaksSuggested * breakMetrics.breakAcceptanceRate / 100)}
                </div>
                <div className="text-sm text-slate-500">
                  Out of {breakMetrics.breaksSuggested} suggestions
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-slate-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${
                    breakMetrics.breakAcceptanceRate >= 80
                      ? 'bg-emerald-500'
                      : breakMetrics.breakAcceptanceRate >= 60
                      ? 'bg-blue-500'
                      : breakMetrics.breakAcceptanceRate >= 40
                      ? 'bg-amber-500'
                      : 'bg-red-500'
                  }`}
                  style={{ width: `${breakMetrics.breakAcceptanceRate}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-500">
                <span>0%</span>
                <span>Goal: 80%</span>
                <span>100%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights Card */}
      <Card className="border-l-4 border-l-blue-500 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <Coffee className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Break Pattern Insights</h3>
              <ul className="space-y-1.5 text-sm text-blue-800">
                <li>• Your break acceptance rate is {breakMetrics.breakAcceptanceRate}% - {breakMetrics.breakAcceptanceRate >= 80 ? 'Excellent!' : breakMetrics.breakAcceptanceRate >= 60 ? 'Good, but room for improvement' : 'Consider accepting more break suggestions'}</li>
                <li>• You've had {breakMetrics.sessionsExceedingThreshold} sessions exceeding healthy duration this week</li>
                <li>• Average continuous usage is {formatTime(breakMetrics.averageContinuousUsage)} - recommended limit is 25 minutes</li>
                <li>• Taking regular breaks can improve focus and reduce eye strain</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
