'use client';

import { useState } from 'react';

interface Platform {
  id: string;
  name: string;
  budget: number;
  spent: number;
  clicks: number;
  cpc: number;
  status: 'active' | 'paused';
}

export default function ContextPage() {
  const [budgets, setBudgets] = useState({
    yandex: 25000,
    google: 20000,
    vk: 15000,
    mytarget: 10000,
  });

  const platforms: Platform[] = [
    {
      id: 'yandex',
      name: 'Яндекс.Директ',
      budget: budgets.yandex,
      spent: 12450,
      clicks: 2450,
      cpc: 5.08,
      status: 'active'
    },
    {
      id: 'google',
      name: 'Google Ads',
      budget: budgets.google,
      spent: 8760,
      clicks: 1200,
      cpc: 7.30,
      status: 'active'
    },
    {
      id: 'vk',
      name: 'VK Реклама',
      budget: budgets.vk,
      spent: 6540,
      clicks: 3200,
      cpc: 2.04,
      status: 'active'
    },
    {
      id: 'mytarget',
      name: 'MyTarget',
      budget: budgets.mytarget,
      spent: 4320,
      clicks: 1800,
      cpc: 2.40,
      status: 'paused'
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🔍 Контекстная реклама</h1>
        <p className="text-gray-600 mt-2">Управление всеми платформами контекстной рекламы</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {platforms.map((platform) => (
          <div key={platform.id} className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">{platform.name}</h3>
                <p className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  platform.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {platform.status === 'active' ? 'Активен' : 'На паузе'}
                </p>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                Управление
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Бюджет</p>
                <p className="text-lg font-semibold">{platform.budget.toLocaleString()} ₽</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Потрачено</p>
                <p className="text-lg font-semibold">{platform.spent.toLocaleString()} ₽</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Клики</p>
                <p className="text-lg font-semibold">{platform.clicks.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">CPC</p>
                <p className="text-lg font-semibold">{platform.cpc} ₽</p>
              </div>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full" 
                style={{ width: `${(platform.spent / platform.budget) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-semibold mb-4">Быстрый запуск кампании</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 hover:bg-blue-50">
            <div className="text-2xl mb-2">🎯</div>
            <div className="font-semibold">Ретаргетинг</div>
            <div className="text-sm text-gray-600">Возврат посетителей</div>
          </button>
          <button className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 hover:bg-blue-50">
            <div className="text-2xl mb-2">🛒</div>
            <div className="font-semibold">E-commerce</div>
            <div className="text-sm text-gray-600">Продажа товаров</div>
          </button>
          <button className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-500 hover:bg-blue-50">
            <div className="text-2xl mb-2">📝</div>
            <div className="font-semibold">Лиды</div>
            <div className="text-sm text-gray-600">Сбор заявок</div>
          </button>
        </div>
      </div>
    </div>
  );
}
