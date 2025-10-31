'use client';

import { useState, useEffect } from 'react';
import MetricsChart from './components/MetricsChart';
import ChannelsTable from './components/ChannelsTable';
import BudgetWidget from './components/BudgetWidget';

interface MetricData {
  date: string;
  visits: number;
  conversions: number;
  cost: number;
}

interface ChannelData {
  id: string;
  name: string;
  type: 'social' | 'context' | 'seo' | 'email' | 'other';
  budget: number;
  spent: number;
  visits: number;
  conversions: number;
  roi: number;
  status: 'active' | 'paused' | 'completed';
}

export default function Dashboard() {
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [channels, setChannels] = useState<ChannelData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [metricsRes, channelsRes] = await Promise.all([
        fetch('/api/metrika'),
        fetch('/api/channels')
      ]);
      
      const metricsData = await metricsRes.json();
      const channelsData = await channelsRes.json();
      
      setMetrics(metricsData);
      setChannels(channelsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const totalBudget = channels.reduce((sum, channel) => sum + channel.budget, 0);
  const totalSpent = channels.reduce((sum, channel) => sum + channel.spent, 0);
  const totalVisits = channels.reduce((sum, channel) => sum + channel.visits, 0);
  const totalConversions = channels.reduce((sum, channel) => sum + channel.conversions, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Панель управления каналами продвижения
          </h1>
          <p className="text-gray-600 mt-2">
            Единый центр контроля всех маркетинговых активностей
          </p>
        </div>

        {/* KPI карточки */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <span className="text-blue-600 text-2xl">₽</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Бюджет</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalSpent.toLocaleString()} / {totalBudget.toLocaleString()} ₽
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <span className="text-green-600 text-2xl">👥</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Визиты</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalVisits.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <span className="text-purple-600 text-2xl">🎯</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Конверсии</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalConversions.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <span className="text-orange-600 text-2xl">📊</span>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">ROI</p>
                <p className="text-2xl font-bold text-gray-900">
                  {((totalConversions / totalSpent) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* График метрик */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h2 className="text-xl font-semibold mb-4">Динамика метрик</h2>
              <MetricsChart data={metrics} />
            </div>
          </div>

          {/* Виджет бюджета */}
          <div className="lg:col-span-1">
            <BudgetWidget channels={channels} />
          </div>
        </div>

        {/* Таблица каналов */}
        <div className="mt-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold mb-4">Каналы продвижения</h2>
            <ChannelsTable channels={channels} />
          </div>
        </div>
      </div>
    </div>
  );
}
