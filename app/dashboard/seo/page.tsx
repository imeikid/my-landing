'use client';

export default function SEOPage() {
  const keywords = [
    { keyword: 'купить товар', position: 3, volume: 5400, trend: 'up' },
    { keyword: 'услуги компании', position: 7, volume: 3200, trend: 'up' },
    { keyword: 'доставка товара', position: 12, volume: 2100, trend: 'down' },
    { keyword: 'отзывы о продукте', position: 5, volume: 1800, trend: 'up' },
  ];

  const contentPlan = [
    { title: '10 способов использования продукта', status: 'published', views: 1240 },
    { title: 'Сравнение с конкурентами', status: 'draft', views: 0 },
    { title: 'Инструкция по применению', status: 'scheduled', views: 0 },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📈 SEO и контент</h1>
        <p className="text-gray-600 mt-2">Поисковая оптимизация и контент-стратегия</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">🎯 Ключевые слова</h2>
          <div className="space-y-4">
            {keywords.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-semibold">{item.keyword}</div>
                  <div className="text-sm text-gray-600">Объем: {item.volume.toLocaleString()}/мес</div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${
                    item.position <= 3 ? 'text-green-600' : 
                    item.position <= 10 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    Позиция: {item.position}
                  </div>
                  <div className={`text-sm ${
                    item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.trend === 'up' ? '↑ Растет' : '↓ Падает'}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 border-2 border-dashed border-gray-300 rounded-lg py-3 text-gray-600 hover:border-blue-500 hover:text-blue-600">
            + Добавить ключевое слово
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-4">📝 План контента</h2>
          <div className="space-y-3">
            {contentPlan.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-semibold">{item.title}</div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className={`px-2 py-1 rounded-full ${
                      item.status === 'published' ? 'bg-green-100 text-green-800' :
                      item.status === 'draft' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {item.status === 'published' ? 'Опубликовано' : 
                       item.status === 'draft' ? 'Черновик' : 'Запланировано'}
                    </span>
                    {item.views > 0 && <span>👁 {item.views} просмотров</span>}
                  </div>
                </div>
                <button className="ml-4 px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
                  Редактировать
                </button>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
            + Создать материал
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-2">🔍</div>
          <h3 className="font-semibold mb-2">Аудит сайта</h3>
          <p className="text-gray-600 text-sm mb-4">Проверка технического SEO</p>
          <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">
            Запустить аудит
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-2">📊</div>
          <h3 className="font-semibold mb-2">Анализ конкурентов</h3>
          <p className="text-gray-600 text-sm mb-4">Сравнение с конкурентами</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded text-sm hover:bg-purple-700">
            Анализировать
          </button>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-2">🔗</div>
          <h3 className="font-semibold mb-2">Бэклинки</h3>
          <p className="text-gray-600 text-sm mb-4">Мониторинг ссылочной массы</p>
          <button className="bg-orange-600 text-white px-4 py-2 rounded text-sm hover:bg-orange-700">
            Проверить ссылки
          </button>
        </div>
      </div>
    </div>
  );
}
