import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { TrendingUp, TrendingDown, Minus, Award, Calendar } from 'lucide-react';
import { calculateWeeklySummary } from '../data/mockData';

export function ContentQualityMetrics() {
  const summary = calculateWeeklySummary();
  const isPositiveChange = summary.changeFromLastWeek > 0;
  const isNeutralChange = Math.abs(summary.changeFromLastWeek) < 1;

  const getTrendIcon = () => {
    if (summary.trend === 'improving') {
      return <TrendingUp className="h-5 w-5 text-emerald-500" />;
    } else if (summary.trend === 'declining') {
      return <TrendingDown className="h-5 w-5 text-red-500" />;
    }
    return <Minus className="h-5 w-5 text-amber-500" />;
  };

  const getTrendText = () => {
    if (summary.trend === 'improving') return 'Improving';
    if (summary.trend === 'declining') return 'Declining';
    return 'Stable';
  };

  const getTrendColor = () => {
    if (summary.trend === 'improving') return 'text-emerald-600 bg-emerald-50';
    if (summary.trend === 'declining') return 'text-red-600 bg-red-50';
    return 'text-amber-600 bg-amber-50';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold mb-1">Content Quality Metrics</h2>
        <p className="text-sm text-slate-500">Track your digital content consumption quality</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Weekly Quality Score */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Weekly Quality Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between">
              <div>
                <div className={`text-4xl font-bold ${getScoreColor(summary.weeklyQualityScore)}`}>
                  {summary.weeklyQualityScore}
                  <span className="text-2xl text-slate-400">/100</span>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  {isNeutralChange ? (
                    <Minus className="h-4 w-4 text-slate-400" />
                  ) : isPositiveChange ? (
                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      isNeutralChange
                        ? 'text-slate-600'
                        : isPositiveChange
                        ? 'text-emerald-600'
                        : 'text-red-600'
                    }`}
                  >
                    {isPositiveChange && '+'}
                    {summary.changeFromLastWeek.toFixed(1)}%
                  </span>
                  <span className="text-sm text-slate-500">vs last week</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Quality Score */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Today's Quality Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-4xl font-bold ${getScoreColor(summary.todayQualityScore)}`}>
              {summary.todayQualityScore}
              <span className="text-2xl text-slate-400">/100</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">Sunday, Feb 23</p>
          </CardContent>
        </Card>

        {/* Total Watch Time */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Total Watch Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-slate-900">
              {Math.floor(summary.totalWatchTime / 60)}h {summary.totalWatchTime % 60}m
            </div>
            <p className="text-sm text-slate-500 mt-2">This week</p>
          </CardContent>
        </Card>

        {/* Most Productive Day */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Most Productive Day
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-emerald-100">
                <Award className="h-6 w-6 text-emerald-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">
                  {summary.mostProductiveDay}
                </div>
                <p className="text-sm text-slate-500">Best quality score</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overall Trend */}
        <Card className="md:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Overall Productivity Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full ${getTrendColor()}`}>
                {getTrendIcon()}
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{getTrendText()}</div>
                <p className="text-sm text-slate-500">
                  {summary.trend === 'improving' && 'Your digital wellbeing is getting better'}
                  {summary.trend === 'declining' && 'Your digital wellbeing needs attention'}
                  {summary.trend === 'stable' && 'Your digital wellbeing is consistent'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
