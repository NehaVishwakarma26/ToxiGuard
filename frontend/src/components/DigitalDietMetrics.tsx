import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown, Youtube, Smartphone } from 'lucide-react';
import { contentCategories, platformDistribution } from '../data/mockData';

export function DigitalDietMetrics() {
  const topCategory = contentCategories.reduce((max, cat) =>
    cat.percentage > max.percentage ? cat : max
  );

  const chartData = contentCategories.map((cat) => ({
    name: cat.name,
    value: cat.percentage,
    color: cat.color,
  }));

  const totalProductiveContent =
    contentCategories.find((c) => c.name === 'Educational')?.minutes || 0;

  const entertainmentCategory = contentCategories.find((c) => c.name === 'Entertainment');
  const entertainmentChange = entertainmentCategory?.change || 0;

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-semibold mb-1">Digital Diet Metrics</h2>
        <p className="text-sm text-slate-500">Analyze your content consumption patterns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Category Breakdown Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Content Category Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3">
                {contentCategories.map((category) => (
                  <div key={category.name} className="flex items-center justify-between p-3 rounded-lg bg-slate-50">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: category.color }}
                      />
                      <div>
                        <div className="font-medium text-slate-900">{category.name}</div>
                        <div className="text-sm text-slate-500">{category.minutes} minutes</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-slate-900">{category.percentage}%</div>
                      <div className="flex items-center gap-1">
                        {category.change > 0 ? (
                          <TrendingUp className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        )}
                        <span
                          className={`text-xs font-medium ${
                            category.change > 0 ? 'text-emerald-600' : 'text-red-600'
                          }`}
                        >
                          {category.change > 0 && '+'}
                          {category.change}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Category */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">
              Top Consumed Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div
                className="p-3 rounded-full"
                style={{ backgroundColor: `${topCategory.color}20` }}
              >
                <Youtube className="h-6 w-6" style={{ color: topCategory.color }} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">{topCategory.name}</div>
                <p className="text-sm text-slate-500">{topCategory.percentage}% of total time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Smart Insights */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-slate-600">Smart Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2">
              {entertainmentChange < 0 ? (
                <div className="p-1.5 rounded-full bg-emerald-100 mt-0.5">
                  <TrendingDown className="h-4 w-4 text-emerald-600" />
                </div>
              ) : (
                <div className="p-1.5 rounded-full bg-red-100 mt-0.5">
                  <TrendingUp className="h-4 w-4 text-red-600" />
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-slate-900">Entertainment Usage</p>
                <p className="text-sm text-slate-600">
                  {entertainmentChange < 0 ? 'Decreased' : 'Increased'} by{' '}
                  {Math.abs(entertainmentChange)}% from last week
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="p-1.5 rounded-full bg-blue-100 mt-0.5">
                <Smartphone className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Productive Content</p>
                <p className="text-sm text-slate-600">
                  {Math.floor(totalProductiveContent / 60)}h {totalProductiveContent % 60}m of
                  educational content
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Platform Distribution */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Platform-wise Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {platformDistribution.map((platform) => (
                <div key={platform.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-900">{platform.name}</span>
                    <span className="text-slate-600">
                      {platform.hours}h ({platform.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all"
                      style={{ width: `${platform.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
