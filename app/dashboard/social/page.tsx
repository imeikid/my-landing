'use client';

import { useState } from 'react';

interface SocialNetwork {
  id: string;
  name: string;
  icon: string;
  followers: number;
  engagement: number;
  posts: number;
  budget: number;
  status: 'active' | 'paused';
}

export default function SocialPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const socialNetworks: SocialNetwork[] = [
    {
      id: 'vk',
      name: 'VK',
      icon: '🔵',
      followers: 15420,
      engagement: 4.2,
      posts: 45,
      budget: 15000,
      status: 'active'
    },
    {
      id: 'telegram',
      name: 'Telegram',
      icon: '🔷',
      followers: 8920,
      engagement: 8.7,
      posts: 32,
      budget: 8000,
      status: 'active'
    },
    {
      id: 'instagram',
      name: 'Instagram',
      icon: '🌈',
      followers: 12450,
      engagement: 3.8,
      posts: 28,
      budget: 12000,
      status: 'active'
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      icon: '🎵',
      followers: 5670,
      engagement: 12.4,
      posts: 15,
      budget: 5000,
      status: 'paused'
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">👥 Социальные сети</h1>
        <p className="text-gray-600 mt-2">Управление сообществами и рекламой в соцсетях</p>
      </div>

      {/* Табы */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {['overview', 'content', 'ads', 'analytics'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab === 'overview' && '📊 Обзор'}
              {tab === 'content' && '📝 Контент'}
              {tab === 'ads' && '🎯 Реклама'}
              {tab === 'analytics' && '📈 Аналитика'}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {socialNetworks.map((network) => (
            <div key={network.id} className="bg-white p-6 rounded-lg shadow-sm border">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{network.icon}</span>
                  <div>
                    <h3 className="font-semibold">{network.name}</h3>
                    <p className={`text-xs ${
                      network.status === 'active' ? 'text-green-600' : 'text-yellow-600'
                    }`}>
                      {network.status === 'active' ? 'Активен' : 'На паузе'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Подписчики:</span>
                  <span className="font-semibold">{network.followers.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Вовлеченность:</span>
                  <span className="font-semibold">{network.engagement}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Публикации:</span>
                  <span className="font-semibold">{network.posts}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Бюджет:</span>
                  <span className="font-semibold">{network.budget.toLocaleString()} ₽</span>
                </div>
              </div>

              <div className="mt-4 flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 rounded text-sm hover:bg-blue-700">
                  Управлять
                </button>
                <button className="px-3 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50">
                  ⋮
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-semibold mb-4">📅 План публикаций</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <div className="text-4xl mb-2">📝</div>
          <h3 className="text-lg font-semibold mb-2">Календарь контента</h3>
          <p className="text-gray-600 mb-4">Запланируйте публикации для всех социальных сетей</p>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Создать публикацию
          </button>
        </div>
      </div>
    </div>
  );
}
