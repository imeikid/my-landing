'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  {
    name: 'Обзор',
    href: '/dashboard',
    icon: '📊',
    description: 'Общая статистика'
  },
  {
    name: 'Контекстная реклама',
    href: '/dashboard/context',
    icon: '🔍',
    description: 'Яндекс.Директ, Google Ads'
  },
  {
    name: 'Социальные сети',
    href: '/dashboard/social',
    icon: '👥',
    description: 'VK, Telegram, Instagram'
  },
  {
    name: 'SEO и контент',
    href: '/dashboard/seo',
    icon: '📈',
    description: 'Поисковая оптимизация'
  },
  {
    name: 'Email-маркетинг',
    href: '/dashboard/email',
    icon: '📧',
    description: 'Рассылки и воронки'
  },
  {
    name: 'Партнерки',
    href: '/dashboard/affiliate',
    icon: '🤝',
    description: 'Партнерские программы'
  },
  {
    name: 'Креативы',
    href: '/dashboard/creatives',
    icon: '🎨',
    description: 'Баннеры и контент'
  },
  {
    name: 'Аналитика',
    href: '/dashboard/analytics',
    icon: '📊',
    description: 'Подробные отчеты'
  },
];

export default function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Панель управления</h1>
            </div>
            <div className="hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    pathname === item.href
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
