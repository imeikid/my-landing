'use client';

export default function AffiliatePage() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">🤝 Партнерские программы</h1>
        <p className="text-gray-600 mt-2">Управление партнерским маркетингом</p>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h2 className="text-xl font-semibold mb-4">Ваши партнерские программы</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-lg font-semibold mb-2">Создайте первую партнерскую программу</h3>
          <p className="text-gray-600 mb-4">Привлекайте партнеров для продвижения ваших товаров и услуг</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Создать программу
          </button>
        </div>
      </div>
    </div>
  );
}
