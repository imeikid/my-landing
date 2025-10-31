'use client';

export default function EmailPage() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">📧 Email-маркетинг</h1>
        <p className="text-gray-600 mt-2">Рассылки и автоматические воронки</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-4">📨</div>
          <h3 className="text-xl font-semibold mb-2">Рассылки</h3>
          <p className="text-gray-600 mb-4">Создайте email-рассылку для вашей аудитории</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Создать рассылку
          </button>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border text-center">
          <div className="text-4xl mb-4">🔄</div>
          <h3 className="text-xl font-semibold mb-2">Автоворонки</h3>
          <p className="text-gray-600 mb-4">Настройте автоматические цепочки писем</p>
          <button className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Создать воронку
          </button>
        </div>
      </div>
    </div>
  );
}
