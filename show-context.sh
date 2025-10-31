#!/bin/bash

echo "=== КОНТЕКСТ ПРОЕКТА my-landing ==="
echo "Директория: $(pwd)"
echo "Время: $(date)"
echo

# package.json
if [ -f "package.json" ]; then
    echo "=== package.json ==="
    cat package.json
    echo
fi

# Next.js конфиги
if [ -f "next.config.ts" ]; then
    echo "=== next.config.ts ==="
    cat next.config.ts
    echo
elif [ -f "next.config.js" ]; then
    echo "=== next.config.js ==="
    cat next.config.js
    echo
fi

# TypeScript конфиг
if [ -f "tsconfig.json" ]; then
    echo "=== tsconfig.json ==="
    cat tsconfig.json
    echo
fi

# Другие конфиги
for config in postcss.config.mjs eslint.config.mjs; do
    if [ -f "$config" ]; then
        echo "=== $config ==="
        cat "$config"
        echo
    fi
done

# Структура проекта (только важные файлы)
echo "=== СТРУКТУРА ПРОЕКТА ==="
find . -type d \( -name "node_modules" -o -name ".next" \) -prune -o -type f \( -name "*.js" -o -name "*.ts" -o -name "*.json" -o -name "*.config.*" -o -name "*.mjs" \) -print | head -30

# PM2 статус если есть
echo
echo "=== PM2 СТАТУС ==="
pm2 list 2>/dev/null | grep -A 10 -B 2 "my-landing\|ultra-landing" || echo "PM2 не настроен или приложение не найдено"
