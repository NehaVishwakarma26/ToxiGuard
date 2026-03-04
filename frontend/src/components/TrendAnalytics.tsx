import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { weeklyData } from '../data/mockData';

export function TrendAnalytics() {
  const chartData = weeklyData.map((day) => ({
    day: day.day,
    qualityScore: day.qualityScore,
    watchTime: day.watchTime,
    doomscrollingEpisodes: day.doomscrollingEpisodes,
    productivePercentage: day.productivePercentage,
  }));

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold mb-1">Trend Analytics</h2>
        <p className="text-sm text-slate-500">Visualize your weekly behavioral patterns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Daily Quality Score Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Quality Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${value}/100`, 'Quality Score']}
                  />
                  <Line
                    type="monotone"
                    dataKey="qualityScore"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-500 mt-3 text-center">
              Track your content quality score changes throughout the week
            </p>
          </CardContent>
        </Card>

        {/* Daily Watch Time Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Watch Time Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${value} min`, 'Watch Time']}
                  />
                  <Bar dataKey="watchTime" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-500 mt-3 text-center">
              Monitor your daily content consumption in minutes
            </p>
          </CardContent>
        </Card>

        {/* Doomscrolling Episodes Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Doomscrolling Episodes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${value} episodes`, 'Doomscrolling']}
                  />
                  <Bar dataKey="doomscrollingEpisodes" fill="#ef4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-500 mt-3 text-center">
              Track unhealthy scrolling patterns by day
            </p>
          </CardContent>
        </Card>

        {/* Productive Content Percentage Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Productive Content %</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis
                    dataKey="day"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    formatter={(value) => [`${value}%`, 'Productive Content']}
                  />
                  <Line
                    type="monotone"
                    dataKey="productivePercentage"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981', r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-slate-500 mt-3 text-center">
              Measure your educational and productive content consumption
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Summary */}
      <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Weekly Trend Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/60 backdrop-blur p-4 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Best Day</div>
            <div className="text-2xl font-bold text-blue-900">Wednesday</div>
            <div className="text-xs text-slate-500">82 quality score</div>
          </div>
          <div className="bg-white/60 backdrop-blur p-4 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Worst Day</div>
            <div className="text-2xl font-bold text-red-600">Saturday</div>
            <div className="text-xs text-slate-500">58 quality score</div>
          </div>
          <div className="bg-white/60 backdrop-blur p-4 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Total Episodes</div>
            <div className="text-2xl font-bold text-amber-600">24</div>
            <div className="text-xs text-slate-500">Doomscrolling</div>
          </div>
          <div className="bg-white/60 backdrop-blur p-4 rounded-lg">
            <div className="text-sm text-slate-600 mb-1">Avg Productive %</div>
            <div className="text-2xl font-bold text-emerald-600">43%</div>
            <div className="text-xs text-slate-500">This week</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
