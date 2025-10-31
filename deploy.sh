#!/bin/bash
cd /root/my-landing

echo "🔨 Собираем проект..."
npm run build

echo "🚀 Перезапускаем через PM2..."
pm2 delete my-landing 2>/dev/null || true
pm2 start npm --name "my-landing" -- start
pm2 save

echo "✅ Готово!"
echo "📊 Статус:"
pm2 status my-landing

echo "🌐 Приложение доступно по адресу:"
echo "http://212.193.26.156:3000"
