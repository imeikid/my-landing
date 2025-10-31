'use client';

export default function AnalyticsPage() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📊 Аналитика</h1>
        <p className="text-gray-600 mt-2">Подробные отчеты и метрики эффективности</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">📈 Основные метрики</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>ROI</span>
              <span className="font-semibold text-green-600">245%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>CPC</span>
              <span className="font-semibold">4.20 ₽</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>CTR</span>
              <span className="font-semibold">3.8%</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>LTV</span>
              <span className="font-semibold">1,240 ₽</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">🔍 Сквозная аналитика</h2>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <div className="text-3xl mb-2">📊</div>
            <p className="text-gray-600">Настройте отслеживание всех этапов воронки</p>
            <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
              Настроить аналитику
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
