import { NextResponse } from 'next/server';

export async function GET() {
  // Mock данные для демонстрации
  const channels = [
    {
      id: '1',
      name: 'Яндекс.Директ',
      type: 'context' as const,
      budget: 50000,
      spent: 32450,
      visits: 2450,
      conversions: 128,
      roi: 2.1,
      status: 'active' as const,
    },
    {
      id: '2',
      name: 'VK Реклама',
      type: 'social' as const,
      budget: 20000,
      spent: 15600,
      visits: 3200,
      conversions: 89,
      roi: 1.8,
      status: 'active' as const,
    },
    {
      id: '3',
      name: 'Instagram',
      type: 'social' as const,
      budget: 15000,
      spent: 9800,
      visits: 5400,
      conversions: 45,
      roi: 1.2,
      status: 'active' as const,
    },
    {
      id: '4',
      name: 'SEO Оптимизация',
      type: 'seo' as const,
      budget: 10000,
      spent: 10000,
      visits: 8900,
      conversions: 210,
      roi: 4.5,
      status: 'completed' as const,
    },
    {
      id: '5',
      name: 'Email рассылка',
      type: 'email' as const,
      budget: 5000,
      spent: 3200,
      visits: 1200,
      conversions: 67,
      roi: 3.2,
      status: 'active' as const,
    },
    {
      id: '6',
      name: 'Google Ads',
      type: 'context' as const,
      budget: 25000,
      spent: 18700,
      visits: 1800,
      conversions: 95,
      roi: 1.5,
      status: 'paused' as const,
    },
  ];

  return NextResponse.json(channels);
}

export async function POST(request: Request) {
  const body = await request.json();
  
  // Здесь будет логика обновления каналов
  // В реальном проекте - сохранение в базу данных
  
  return NextResponse.json({ success: true });
}
