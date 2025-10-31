'use client';

export default function CreativesPage() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🎨 Креативы</h1>
        <p className="text-gray-600 mt-2">Баннеры, видео и рекламные материалы</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-4">🖼️</div>
          <h3 className="text-xl font-semibold mb-2">Баннеры</h3>
          <p className="text-gray-600 mb-4">Создайте рекламные баннеры</p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
            Создать баннер
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-4">🎥</div>
          <h3 className="text-xl font-semibold mb-2">Видео</h3>
          <p className="text-gray-600 mb-4">Создайте рекламные ролики</p>
          <button className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700">
            Создать видео
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-4">🧪</div>
          <h3 className="text-xl font-semibold mb-2">A/B Тесты</h3>
          <p className="text-gray-600 mb-4">Тестируйте разные варианты креативов</p>
          <button className="bg-purple-600 text-white px-4 py-2 rounded text-sm hover:bg-purple-700">
            Начать тест
          </button>
        </div>
      </div>
    </div>
  );
}
