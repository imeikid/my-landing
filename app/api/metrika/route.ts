import { NextResponse } from 'next/server';

const YANDEX_METRIKA_COUNTER_ID = '105011676';
const YANDEX_OAUTH_TOKEN = process.env.YANDEX_OAUTH_TOKEN;

export async function GET() {
  try {
    // Для демонстрации возвращаем mock данные
    // В реальном проекте нужно использовать OAuth токен
    
    const mockData = generateMockMetricsData();
    
    return NextResponse.json(mockData);
  } catch (error) {
    console.error('Error fetching Metrika data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch metrics data' },
      { status: 500 }
    );
  }
}

// Функция для реального запроса к API Яндекс.Метрики
async function fetchRealMetrikaData() {
  const response = await fetch(
    `https://api-metrika.yandex.net/stat/v1/data?ids=${YANDEX_METRIKA_COUNTER_ID}&metrics=ym:s:visits,ym:s:users,ym:s:pageviews,ym:s:bounceRate&dimensions=ym:s:date&date1=30daysAgo&date2=today`,
    {
      headers: {
        'Authorization': `OAuth ${YANDEX_OAUTH_TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch Metrika data');
  }

  return await response.json();
}

function generateMockMetricsData() {
  const data = [];
  const today = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    
    data.push({
      date: date.toISOString().split('T')[0],
      visits: Math.floor(Math.random() * 1000) + 200,
      conversions: Math.floor(Math.random() * 50) + 10,
      cost: Math.floor(Math.random() * 5000) + 1000,
    });
  }
  
  return data;
}
