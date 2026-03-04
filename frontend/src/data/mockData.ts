// Mock data for Digital Wellbeing Analytics Dashboard

export interface DailyData {
  day: string;
  date: string;
  qualityScore: number;
  watchTime: number; // in minutes
  doomscrollingEpisodes: number;
  productivePercentage: number;
  sessionCount: number;
}

export interface ContentCategory {
  name: string;
  percentage: number;
  minutes: number;
  color: string;
  change: number; // percentage change from last week
}

export interface Platform {
  name: string;
  percentage: number;
  hours: number;
}

export interface DoomscrollingData {
  episodesThisWeek: number;
  longestSession: number; // in minutes
  averageSessionDuration: number; // in minutes
  shortFormContentCount: number;
  peakTime: string;
  mostBingeDay: string;
  averageSessionsPerDay: number;
}

export interface BreakMetrics {
  breaksSuggested: number;
  sessionsExceedingThreshold: number;
  longestSessionWithoutBreak: number; // in minutes
  averageContinuousUsage: number; // in minutes
  breakAcceptanceRate: number; // percentage
}

// Weekly data (Monday to Sunday)
export const weeklyData: DailyData[] = [
  {
    day: 'Mon',
    date: '2026-02-17',
    qualityScore: 68,
    watchTime: 145,
    doomscrollingEpisodes: 3,
    productivePercentage: 42,
    sessionCount: 8,
  },
  {
    day: 'Tue',
    date: '2026-02-18',
    qualityScore: 75,
    watchTime: 120,
    doomscrollingEpisodes: 2,
    productivePercentage: 55,
    sessionCount: 6,
  },
  {
    day: 'Wed',
    date: '2026-02-19',
    qualityScore: 82,
    watchTime: 95,
    doomscrollingEpisodes: 1,
    productivePercentage: 68,
    sessionCount: 5,
  },
  {
    day: 'Thu',
    date: '2026-02-20',
    qualityScore: 71,
    watchTime: 165,
    doomscrollingEpisodes: 4,
    productivePercentage: 38,
    sessionCount: 9,
  },
  {
    day: 'Fri',
    date: '2026-02-21',
    qualityScore: 64,
    watchTime: 210,
    doomscrollingEpisodes: 5,
    productivePercentage: 28,
    sessionCount: 11,
  },
  {
    day: 'Sat',
    date: '2026-02-22',
    qualityScore: 58,
    watchTime: 245,
    doomscrollingEpisodes: 6,
    productivePercentage: 22,
    sessionCount: 13,
  },
  {
    day: 'Sun',
    date: '2026-02-23',
    qualityScore: 72,
    watchTime: 180,
    doomscrollingEpisodes: 3,
    productivePercentage: 45,
    sessionCount: 8,
  },
];

export const contentCategories: ContentCategory[] = [
  {
    name: 'Educational',
    percentage: 32,
    minutes: 384,
    color: '#10b981', // green
    change: 8,
  },
  {
    name: 'Entertainment',
    percentage: 45,
    minutes: 540,
    color: '#8b5cf6', // purple
    change: -5,
  },
  {
    name: 'Negative/Toxic',
    percentage: 13,
    minutes: 156,
    color: '#ef4444', // red
    change: -12,
  },
  {
    name: 'News',
    percentage: 10,
    minutes: 120,
    color: '#3b82f6', // blue
    change: 3,
  },
];

export const platformDistribution: Platform[] = [
  { name: 'YouTube', percentage: 42, hours: 8.4 },
  { name: 'TikTok', percentage: 28, hours: 5.6 },
  { name: 'Instagram', percentage: 18, hours: 3.6 },
  { name: 'Twitter/X', percentage: 8, hours: 1.6 },
  { name: 'Other', percentage: 4, hours: 0.8 },
];

export const doomscrollingMetrics: DoomscrollingData = {
  episodesThisWeek: 24,
  longestSession: 87,
  averageSessionDuration: 23,
  shortFormContentCount: 1247,
  peakTime: '9:00 PM - 11:00 PM',
  mostBingeDay: 'Saturday',
  averageSessionsPerDay: 3.4,
};

export const breakMetrics: BreakMetrics = {
  breaksSuggested: 18,
  sessionsExceedingThreshold: 12,
  longestSessionWithoutBreak: 127,
  averageContinuousUsage: 34,
  breakAcceptanceRate: 61,
};

// Summary calculations
export const calculateWeeklySummary = () => {
  const totalQualityScore = weeklyData.reduce((sum, day) => sum + day.qualityScore, 0);
  const averageQualityScore = Math.round(totalQualityScore / weeklyData.length);
  
  const totalWatchTime = weeklyData.reduce((sum, day) => sum + day.watchTime, 0);
  
  const todayData = weeklyData[weeklyData.length - 1];
  const todayQualityScore = todayData.qualityScore;
  
  // Mock last week's average for comparison
  const lastWeekAverage = 65;
  const changeFromLastWeek = ((averageQualityScore - lastWeekAverage) / lastWeekAverage) * 100;
  
  // Find most productive day
  const mostProductiveDay = weeklyData.reduce((max, day) => 
    day.qualityScore > max.qualityScore ? day : max
  );
  
  // Determine trend
  const firstHalfAvg = weeklyData.slice(0, 3).reduce((sum, d) => sum + d.qualityScore, 0) / 3;
  const secondHalfAvg = weeklyData.slice(4).reduce((sum, d) => sum + d.qualityScore, 0) / 3;
  const trend = secondHalfAvg > firstHalfAvg ? 'improving' : secondHalfAvg < firstHalfAvg ? 'declining' : 'stable';
  
  return {
    weeklyQualityScore: averageQualityScore,
    todayQualityScore,
    changeFromLastWeek: Math.round(changeFromLastWeek * 10) / 10,
    totalWatchTime,
    mostProductiveDay: mostProductiveDay.day,
    trend,
  };
};

export const aiSummary = {
  behavioralSummary: "This week showed mixed digital wellbeing patterns. You started strong with improving quality scores mid-week (Wednesday peaked at 82), but experienced significant decline over the weekend. Weekend consumption increased by 68% compared to weekdays, primarily driven by entertainment and short-form content.",
  riskyPatterns: [
    "Weekend binge-watching: Saturday showed 245 minutes of watch time with 6 doomscrolling episodes",
    "Late-night scrolling: Peak doomscrolling occurs between 9-11 PM, affecting sleep patterns",
    "Low break acceptance: Only 61% of suggested breaks were taken during extended sessions",
    "Toxic content exposure increased to 13% of total consumption on Friday-Saturday"
  ],
  positiveHighlights: [
    "Strong mid-week performance with 82/100 quality score on Wednesday",
    "Educational content increased by 8% compared to last week",
    "Toxic/negative content exposure decreased by 12% overall",
    "Average session duration decreased from 28 to 23 minutes"
  ],
  suggestedImprovements: [
    "Set a weekend consumption limit of 3 hours per day to prevent binge-watching",
    "Enable 'Wind Down' mode after 8:30 PM to reduce late-night scrolling",
    "Accept break suggestions more consistently - aim for 80% acceptance rate",
    "Consider blocking or limiting toxic content sources during vulnerable hours",
    "Maintain Wednesday's routine as a template for other days"
  ]
};
