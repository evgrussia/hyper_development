#!/bin/bash
# Установка Nginx + SSL для hyper-development.ru и api.hyper-development.ru.
# Запуск на VPS (один раз): sudo bash /home/deploy/hyper_development/deploy/install-nginx-and-ssl.sh
#
# Скрипт идемпотентен: его можно запускать повторно.

set -e

CONF_SOURCE="/home/deploy/hyper_development/deploy/nginx-hyper-development.ru.conf"
CONF_DEST="/etc/nginx/sites-available/hyper-development.ru"
SITES_ENABLED="/etc/nginx/sites-enabled/hyper-development.ru"
WEBROOT="/var/www/hyper-development"
DOMAINS="hyper-development.ru,api.hyper-development.ru"

echo ">>> Подготовка webroot для ACME..."
mkdir -p "$WEBROOT/.well-known/acme-challenge"
chown -R www-data:www-data "$WEBROOT"

echo ">>> Копирование конфига Nginx..."
cp "$CONF_SOURCE" "$CONF_DEST"
sed -i 's/\r$//' "$CONF_DEST"

echo ">>> Включение сайта..."
rm -f /etc/nginx/sites-enabled/hyper-development.ru*
ln -sf "$CONF_DEST" "$SITES_ENABLED"

echo ">>> Проверка конфигурации Nginx..."
nginx -t
systemctl reload nginx

echo ">>> Запрос SSL-сертификата (Let's Encrypt, webroot)..."
# certonly --webroot, а НЕ --nginx: --nginx переписывает конфиги соседних
# проектов на этом же хосте, а webroot трогает только ACME-каталог.
certbot certonly --webroot -w "$WEBROOT" \
  -d hyper-development.ru -d api.hyper-development.ru \
  --non-interactive --agree-tos --register-unsafely-without-email \
  --keep-until-expiring

echo ">>> Финальная перезагрузка Nginx..."
nginx -t
systemctl reload nginx

echo ">>> Готово."
curl -sI https://hyper-development.ru/ | head -5
