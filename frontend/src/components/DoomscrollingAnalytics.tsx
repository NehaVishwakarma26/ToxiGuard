import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Clock, TrendingUp, Calendar, Video, AlertTriangle } from 'lucide-react';
import { doomscrollingMetrics } from '../data/mockData';

export function DoomscrollingAnalytics() {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold mb-1">Doomscrolling Analytics</h2>
        <p className="text-sm text-slate-500">Monitor unhealthy scrolling patterns</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Episodes This Week */}
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Doomscrolling Episodes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-red-100">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {doomscrollingMetrics.episodesThisWeek}
                </div>
                <p className="text-xs text-slate-500">This week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Longest Session */}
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
                  {formatTime(doomscrollingMetrics.longestSession)}
                </div>
                <p className="text-xs text-slate-500">Continuous viewing</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Average Session Duration */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Avg Session Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-blue-100">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {formatTime(doomscrollingMetrics.averageSessionDuration)}
                </div>
                <p className="text-xs text-slate-500">Per session</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Short-form Content Count */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Short-form Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-purple-100">
                <Video className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {doomscrollingMetrics.shortFormContentCount.toLocaleString()}
                </div>
                <p className="text-xs text-slate-500">Videos watched</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Peak Time */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Peak Doomscrolling Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-orange-100">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {doomscrollingMetrics.peakTime}
                </div>
                <p className="text-sm text-slate-500">Most vulnerable period</p>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-lg bg-orange-50 border border-orange-100">
              <p className="text-sm text-orange-800">
                <span className="font-medium">💡 Tip:</span> Consider enabling "Wind Down" mode
                during these hours to reduce late-night scrolling.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Most Binge Day */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Most Binge Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-rose-100">
                <Calendar className="h-5 w-5 text-rose-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {doomscrollingMetrics.mostBingeDay}
                </div>
                <p className="text-xs text-slate-500">Highest consumption</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Average Sessions Per Day */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Avg Sessions/Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-indigo-100">
                <TrendingUp className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">
                  {doomscrollingMetrics.averageSessionsPerDay.toFixed(1)}
                </div>
                <p className="text-xs text-slate-500">Daily average</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Warning Banner */}
      <Card className="border-l-4 border-l-red-500 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">High Doomscrolling Activity Detected</h3>
              <p className="text-sm text-red-800">
                You've had {doomscrollingMetrics.episodesThisWeek} doomscrolling episodes this
                week, with sessions averaging {doomscrollingMetrics.averageSessionDuration} minutes.
                Consider setting time limits or using the "Take a Break" feature more frequently.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
