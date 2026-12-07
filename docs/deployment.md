---
title: "Деплой Hyper-Development на VPS"
created_by: "DevOps Agent"
created_at: "2025-01-29"
updated_at: "2026-12-07"
---

# Деплой на production (VPS)

## Параметры

| Параметр | Значение |
|----------|----------|
| Домен сайта | hyper-development.ru |
| Домен API | api.hyper-development.ru |
| VPS | 153.52.129.49 |
| Пользователь | deploy |
| Репозиторий | https://github.com/evgrussia/hyper_development.git |
| Путь на сервере | /home/deploy/hyper_development |
| Порт фронтенда | **8085** (только 127.0.0.1) |
| Порт order-api | **8086** (только 127.0.0.1) |
| Деплой | только через git |

> **A-записи.** `hyper-development.ru` и `api.hyper-development.ru` указывают на
> 153.52.129.49. У `www.hyper-development.ru` A-записи НЕТ — этот домен не
> обслуживается и в сертификат не входит. Если понадобится, сначала добавьте
> A-запись у регистратора, затем `www` в оба места конфига и в выпуск сертификата.

## Docker-инфраструктура

- **frontend/Dockerfile** — multi-stage: Node 20 (Vite build) → Nginx Alpine (раздача статики).
- **api/Dockerfile** — Node 20 Alpine, сервис POST /send-order → Telegram.
- **docker-compose.yml** — сервисы `frontend` (127.0.0.1:8085:80), `order-api` (127.0.0.1:8086:3000).

Порты публикуются **только на петлю**. Наружу смотрит хостовый nginx: прямой
доступ к контейнерам из интернета не нужен и небезопасен (order-api принимает
заявки без ограничения по origin).

## Переменные окружения

`order-api` требует `TELEGRAM_BOT_TOKEN` — без него `POST /send-order` отвечает 500.
Значения лежат в файле `.env` в корне репозитория на сервере (файл НЕ в git):

```bash
cd /home/deploy/hyper_development
cp deploy/.env.example .env
chmod 600 .env
# вписать TELEGRAM_BOT_TOKEN в .env
```

| Переменная | Обязательна | По умолчанию | Назначение |
|------------|--------------|---------------|------------|
| `TELEGRAM_BOT_TOKEN` | да | — | токен бота, которому шлются заявки |
| `TELEGRAM_CHAT_ID` | нет | `219800788` | чат Telegram для заявок |
| `VITE_ORDER_API_URL` | нет | `https://api.hyper-development.ru/send-order` | адрес order-api, вшитый во фронтенд |

## Деплой (только через git)

На сервере под пользователем `deploy`:

```bash
cd /home/deploy/hyper_development
git fetch origin && git pull origin main
docker compose build
docker compose up -d
```

Проверка:

```bash
docker ps --filter name=hyper_development
curl -s http://127.0.0.1:8085/health          # ожидается "ok"
curl -s http://127.0.0.1:8086/health          # ожидается {"ok":true}
# без токена — 500, с токеном — 200
curl -s -X POST http://127.0.0.1:8086/send-order \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","contact":"+7"}'
```

## Nginx и SSL

Хостовый nginx уже занят другим проектом (`balance-space.ru`), поэтому:

- конфиг проекта лежит в `deploy/nginx-hyper-development.ru.conf`;
- сертификаты выпускаются через `certbot certonly --webroot`, а НЕ `--nginx`:
  `--nginx` переписывает конфиги соседей, `--webroot` трогает только ACME-каталог;
- webroot для ACME: `/var/www/hyper-development`.

```bash
cd /home/deploy/hyper_development
sed -i 's/\r$//' deploy/*.sh deploy/*.conf   # на всякий случай CRLF → LF
sudo bash deploy/install-nginx-and-ssl.sh
```

Скрипт:

1. Готовит webroot `/var/www/hyper-development` для ACME-challenge.
2. Копирует конфиг в `/etc/nginx/sites-available/hyper-development.ru`.
3. Включает сайт (symlink в `sites-enabled`).
4. Проверяет конфиг (`nginx -t`) и перезагружает nginx.
5. Выпускает сертификат для `hyper-development.ru` и `api.hyper-development.ru`.
6. Перезагружает nginx и печатает ответ главной страницы.

Скрипт идемпотентен — его можно запускать повторно (например, после смены
доменов или продления сертификата).

### Ручные шаги (если скрипт не использовать)

```bash
sudo install -m 644 /home/deploy/hyper_development/deploy/nginx-hyper-development.ru.conf \
    /etc/nginx/sites-available/hyper-development.ru
sudo ln -sf /etc/nginx/sites-available/hyper-development.ru /etc/nginx/sites-enabled/
sudo mkdir -p /var/www/hyper-development/.well-known/acme-challenge
sudo chown -R www-data:www-data /var/www/hyper-development
sudo nginx -t && sudo systemctl reload nginx
sudo certbot certonly --webroot -w /var/www/hyper-development \
    -d hyper-development.ru -d api.hyper-development.ru \
    --non-interactive --agree-tos --register-unsafely-without-email
sudo systemctl reload nginx
```

## Маршрутизация

| Адрес | Куда |
|-------|------|
| `https://hyper-development.ru/` | frontend (127.0.0.1:8085) |
| `https://hyper-development.ru/api/send-order` | order-api (127.0.0.1:8086) |
| `https://api.hyper-development.ru/send-order` | order-api (127.0.0.1:8086) |

Фронтенд собирается с `VITE_ORDER_API_URL=https://api.hyper-development.ru/send-order`
(то же значение, что и в CI) — форма шлёт заявку напрямую на API-хост. Дублирующий
маршрут `/api/` на основном домене оставлен как запасной: он работает даже если
API-хост недоступен по какой-то причине.

## Rollback

```bash
cd /home/deploy/hyper_development
git checkout <предыдущий_коммит>
docker compose build && docker compose up -d
```

## Важно

- Порты 80, 443 и 8082–8084, 8090–8096, 3010–3011, 5433, 3105, 9095–9097 заняты
  другими проектами на этом же VPS. Для hyper_development заняты **8085** и **8086**.
- Не править чужие конфиги в `/etc/nginx/sites-available/` — на этом хосте живёт
  проект balance-space с отдельными сертификатами.
- Фото разработчика: по умолчанию используется `frontend/public/developer-photo.svg`
  (URL: `/developer-photo.svg`). Чтобы использовать PNG, добавьте `developer-photo.png`
  в `public/` и смените URL в `About.tsx`.

---
*Документ обновлён: DevOps Agent | Дата: 2026-12-07*
