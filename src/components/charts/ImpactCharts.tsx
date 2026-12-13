import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  COMMUNITY_ROLE_MIX,
  MONTHLY_FOOD_RESCUE_DATA,
  WEEKLY_IFTAR_ENGAGEMENT,
} from '../../data/mockImpact';
import { useAoun } from '../../hooks/useAoun';

const MONTH_AR: Record<string, string> = {
  Oct: 'أكتوبر',
  Nov: 'نوفمبر',
  Dec: 'ديسمبر',
  Jan: 'يناير',
  Feb: 'فبراير',
  Mar: 'مارس',
};

const WEEK_AR: Record<string, string> = {
  'Ramadan W1': 'الأسبوع 1',
  'Ramadan W2': 'الأسبوع 2',
  'Ramadan W3': 'الأسبوع 3',
  'Ramadan W4': 'الأسبوع 4',
};

const ROLE_MIX_AR: Record<string, string> = {
  'Food Donors': 'متبرعو الطعام',
  Charities: 'الجمعيات الخيرية',
  Volunteers: 'المتطوعون',
  'Verified Iftar Hosts': 'مضيفو الإفطار',
};

export const FoodRescuedTrendChart: React.FC = () => {
  const { language } = useAoun();
  const data = MONTHLY_FOOD_RESCUE_DATA.map((row) => ({
    ...row,
    label: language === 'ar' ? MONTH_AR[row.month] ?? row.month : row.month,
  }));

  return (
    <div className="h-80 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="aounTrendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1769AA" stopOpacity={0.24} />
              <stop offset="95%" stopColor="#1769AA" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EEF6" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: '#5B6E84', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5B6E84', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#DCE7F2',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Area
            type="monotone"
            dataKey="mealsRescued"
            name={language === 'ar' ? 'وجبات منقَذة (تجريبي)' : 'Meals rescued (sample)'}
            stroke="#1769AA"
            strokeWidth={2.5}
            fill="url(#aounTrendFill)"
            dot={{ r: 3.5, fill: '#1769AA', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const IftarEngagementChart: React.FC = () => {
  const { language } = useAoun();
  const data = WEEKLY_IFTAR_ENGAGEMENT.map((row) => ({
    ...row,
    label: language === 'ar' ? WEEK_AR[row.week] ?? row.week : row.week,
  }));

  return (
    <div className="h-72 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 0 }} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EEF6" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: '#5B6E84', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#5B6E84', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#DCE7F2',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar
            dataKey="seatsShared"
            name={language === 'ar' ? 'المقاعد المعروضة (تجريبي)' : 'Seats offered (sample)'}
            fill="#102A43"
            radius={[4, 4, 0, 0]}
            isAnimationActive={false}
          />
          <Bar
            dataKey="soloGuests"
            name={language === 'ar' ? 'الضيوف المشاركون (تجريبي)' : 'Solo guests welcomed (sample)'}
            fill="#E8B65A"
            radius={[4, 4, 0, 0]}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CommunityRolesChart: React.FC = () => {
  const { language } = useAoun();
  const data = COMMUNITY_ROLE_MIX.map((row) => ({
    id: row.name,
    name: language === 'ar' ? ROLE_MIX_AR[row.name] ?? row.name : row.name,
    value: row.value,
    color: row.color,
  }));

  return (
    <div className="h-64 w-full" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="46%"
            innerRadius={50}
            outerRadius={82}
            paddingAngle={2}
            isAnimationActive={false}
          >
            {data.map((entry) => (
              <Cell key={entry.id} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#DCE7F2',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
