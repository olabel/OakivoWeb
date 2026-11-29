import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { PageViewEvent, AnalyticsSummary } from '../utils/analytics';
import { Globe, Users, Monitor, Target, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AdminAnalyticsDashboardProps {
  events: PageViewEvent[];
  summary?: AnalyticsSummary | null;
}

const COLORS = ['#23c694', '#0f5e4a', '#85e1bf', '#d4a373', '#1e2d27'];

const AdminAnalyticsDashboard: React.FC<AdminAnalyticsDashboardProps> = ({ events, summary }) => {
  const { language } = useLanguage();
  const isFr = language === 'fr';

  // Aggregate data for Visitor Growth (Line Chart) over the last 7 days
  const growthDataMap = new Map<string, number>();
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    growthDataMap.set(d.toLocaleDateString(isFr ? 'fr-CA' : 'en-CA', { month: 'numeric', day: 'numeric' }), 0);
  }

  events.forEach(ev => {
    const date = new Date(ev.timestamp).toLocaleDateString(isFr ? 'fr-CA' : 'en-CA', { month: 'numeric', day: 'numeric' });
    if (growthDataMap.has(date)) {
      growthDataMap.set(date, (growthDataMap.get(date) || 0) + 1);
    } else {
      growthDataMap.set(date, 1);
    }
  });

  const growthData = Array.from(growthDataMap.entries())
    .map(([date, visitors]) => ({ date, visitors }));

  // Interaction Patterns - Page Views (Bar Chart)
  const pageMap = new Map<string, number>();
  events.forEach(ev => {
    pageMap.set(ev.path, (pageMap.get(ev.path) || 0) + 1);
  });

  const pageData = Array.from(pageMap.entries())
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  // Device Data - Pie Chart
  const deviceMap = new Map<string, number>();
  events.forEach(ev => {
    const rawDev = ev.device || 'Desktop';
    const translatedDev = isFr 
      ? (rawDev === 'Desktop' ? 'Ordinateur' : rawDev === 'Mobile' ? 'Mobile' : rawDev === 'Tablet' ? 'Tablette' : rawDev)
      : rawDev;
    deviceMap.set(translatedDev, (deviceMap.get(translatedDev) || 0) + 1);
  });

  const deviceData = Array.from(deviceMap.entries()).map(([name, value]) => ({ name, value }));

  const utmBreakdown = summary?.utmBreakdown || [];

  return (
    <div className="space-y-8 mt-8">
      {/* 0. Funnel Conversion Telemetry & UTM Attribution */}
      {summary && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-5">
            <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-lg">
              <TrendingUp size={20} className="text-emerald-500" />
              {isFr ? 'Entonnoir Diagnostics → Rendez-vous' : 'Diagnostic-to-Booking Funnel'}
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] font-mono uppercase text-slate-500 block">
                  {isFr ? 'Démarrés' : 'Started'}
                </span>
                <span className="text-2xl font-bold font-display text-oakivo-primary mt-1 block">
                  {summary.diagnosticStarts ?? 0}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <span className="text-[10px] font-mono uppercase text-[#0f5e4a] block">
                  {isFr ? 'Complétés' : 'Completed'}
                </span>
                <span className="text-2xl font-bold font-display text-[#0f5e4a] mt-1 block">
                  {summary.diagnosticCompletions ?? 0}
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-100">
                <span className="text-[10px] font-mono uppercase text-emerald-700 block">
                  {isFr ? 'Confirmés' : 'Bookings'}
                </span>
                <span className="text-2xl font-bold font-display text-emerald-900 mt-1 block">
                  {summary.bookingConversions ?? 0}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-lg">
                <Target size={20} className="text-[#0f5e4a]" />
                {isFr ? 'Attribution des Campagnes UTM' : 'UTM Campaign Attribution'}
              </div>
              <span className="text-[10px] font-mono text-gray-400 uppercase">
                {utmBreakdown.length} {isFr ? 'Campagnes' : 'Campaigns'}
              </span>
            </div>
            {utmBreakdown.length === 0 ? (
              <p className="text-xs text-gray-500 font-mono py-4">
                {isFr
                  ? 'Aucune visite étiquetée UTM enregistrée pour le moment. Utilisez le générateur UTM ci-dessous.'
                  : 'No tagged UTM visits recorded yet. Use the UTM Campaign Link Builder below to tag outbound links.'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="text-gray-400 uppercase text-[9px] border-b border-gray-100">
                      <th className="pb-2">{isFr ? 'Campagne' : 'Campaign'}</th>
                      <th className="pb-2">{isFr ? 'Source / Médium' : 'Source / Medium'}</th>
                      <th className="pb-2 text-right">{isFr ? 'Visites' : 'Visits'}</th>
                      <th className="pb-2 text-right">{isFr ? 'Conv.' : 'Conv.'}</th>
                      <th className="pb-2 text-right">{isFr ? 'Taux' : 'Rate'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {utmBreakdown.slice(0, 6).map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-2.5 font-bold text-oakivo-primary">{row.campaign}</td>
                        <td className="py-2.5 text-gray-600">{row.source} / {row.medium}</td>
                        <td className="py-2.5 text-right">{row.visits}</td>
                        <td className="py-2.5 text-right font-bold text-emerald-600">{row.conversions}</td>
                        <td className="py-2.5 text-right font-bold text-[#0f5e4a]">{row.conversionRate}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 1. Visitor Growth Line Chart */}
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-lg mb-6">
          <Users size={20} className="text-[#0f5e4a]" />
          {isFr ? 'Trajectoire de Croissance des Visiteurs (7 Derniers Jours)' : 'Visitor Growth (Last 7 Days)'}
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growthData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Line type="monotone" dataKey="visitors" stroke="#23c694" strokeWidth={3} dot={{ r: 4, fill: '#23c694' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 2. Page View Interactions Bar Chart */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-lg mb-6">
            <Globe size={20} className="text-emerald-500" />
            {isFr ? 'Chemins d\'Interaction Principaux' : 'Top Interaction Paths'}
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pageData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="path" type="category" stroke="#64748b" fontSize={10} width={100} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="views" fill="#10b981" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Device Distribution Pie Chart */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 font-display font-bold text-lg mb-6">
            <Monitor size={20} className="text-indigo-500" />
            {isFr ? 'Télémétrie des Appareils Visiteurs' : 'Visitor Device Telemetry'}
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsDashboard;
