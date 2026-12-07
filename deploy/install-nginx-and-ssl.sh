#!/bin/bash
# Установка Nginx + SSL для hyper-development.ru и api.hyper-development.ru.
# Запуск на VPS (один раз): sudo bash /home/deploy/hyper_development/deploy/install-nginx-and-ssl.sh
#
# Скрипт идемпотентен: его можно запускать повторно.

set -e

DEPLOY_DIR="/home/deploy/hyper_development/deploy"
CONF_SOURCE="$DEPLOY_DIR/nginx-hyper-development.ru.conf"
ACME_SOURCE="$DEPLOY_DIR/nginx-acme-hyper-development.ru.conf"
CONF_DEST="/etc/nginx/sites-available/hyper-development.ru"
ACME_DEST="/etc/nginx/sites-available/hyper-development-acme.conf"
SITES_ENABLED="/etc/nginx/sites-enabled"
WEBROOT="/var/www/hyper-development"

echo ">>> Подготовка webroot для ACME..."
mkdir -p "$WEBROOT/.well-known/acme-challenge"
chown -R www-data:www-data "$WEBROOT"

# Шаг 1: включаем ТОЛЬКО HTTP-обработчик ACME. Основной конфиг на этом шаге
# выключен — он ссылается на сертификат, которого ещё нет, и `nginx -t` на нём
# падает, ломая перезагрузку nginx для всех проектов на хосте.
echo ">>> Включение временного ACME-конфига..."
rm -f "$SITES_ENABLED/hyper-development.ru" "$SITES_ENABLED/hyper-development-acme.conf"
cp "$ACME_SOURCE" "$ACME_DEST"
sed -i 's/\r$//' "$ACME_DEST"
ln -sf "$ACME_DEST" "$SITES_ENABLED/hyper-development-acme.conf"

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

# Шаг 2: сертификат выпущен — включаем основной конфиг с TLS и убираем bootstrap.
echo ">>> Включение основного конфига..."
rm -f "$SITES_ENABLED/hyper-development-acme.conf"
cp "$CONF_SOURCE" "$CONF_DEST"
sed -i 's/\r$//' "$CONF_DEST"
ln -sf "$CONF_DEST" "$SITES_ENABLED/hyper-development.ru"

echo ">>> Финальная проверка и перезагрузка Nginx..."
nginx -t
systemctl reload nginx

echo ">>> Готово."
curl -sI https://hyper-development.ru/ | head -5
