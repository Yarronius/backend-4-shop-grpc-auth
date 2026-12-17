# Shop — backend-4-shop-grpc-auth

Учебный проект интернет-магазина, построенный на микросервисной архитектуре: REST API + сервис аутентификации, взаимодействующие между собой по **gRPC**. Проект включает фронтенд на Vue 3 и полную инфраструктуру для локального развёртывания через Docker Compose.

## Архитектура

| Сервис | Роль | Технологии |
| ------ | ---- | ---------- |
| **shopAPI** | Основной REST API магазина (продукты, клиенты, поставщики, изображения). Проверяет JWT-токены, обращаясь к сервису аутентификации по gRPC. | Java 21, Spring Boot 3, PostgreSQL, gRPC-клиент |
| **shopAUTH** | Сервис аутентификации и авторизации. Выпускает и проверяет JWT, управляет пользователями и сессиями, предоставляет gRPC-сервер. | Java 21, Spring Boot 3, PostgreSQL, gRPC-сервер, JWT |
| **shopINIT** | Инфраструктура: Docker Compose, Nginx (reverse-proxy + балансировка), pgAdmin, инициализация БД. | Docker Compose, Nginx |
| **shopUI** | Веб-интерфейс для демонстрации работы API. | Vue 3, Vite, Vue Router, Vuex |

## Технологии

- **Java 21**, Spring Boot (starter-web, starter-data-jpa, starter-validation)
- **PostgreSQL 15** (две базы: `shopAPI` и `shopAUTH`)
- **gRPC** (`net.devh:grpc-spring-boot-starter`) + **Protocol Buffers** (`protoc` 3.25.3)
- **JWT** (auth0 `java-jwt`)
- **Lombok**
- **springdoc-openapi** (Swagger UI)
- **Maven** (сборка)
- **Vue 3 / Vite** (фронтенд)
- **Docker / Docker Compose** (развёртывание)

## Структура репозитория

```
backend-4-shop-grpc-auth/
├── src/
│   ├── shopAPI/          # REST API (Spring Boot)
│   │   └── src/main/
│   │       ├── java/     # контроллеры, gRPC-клиент, security
│   │       ├── proto/    # cfg.proto (общая схема с AUTH)
│   │       └── resources/
│   ├── shopAUTH/         # сервис аутентификации (Spring Boot + gRPC)
│   │   └── src/main/
│   │       ├── java/     # gRPC-сервис, JWT, репозитории
│   │       └── proto/    # cfg.proto
│   ├── shopINIT/         # Docker Compose, Nginx, SQL-скрипты
│   └── shopUI/           # фронтенд (Vue 3 + Vite)
└── pom.xml               # агрегирующий Maven-проект (корень)
```

## Быстрый старт

Развёртывание выполняется через `shopINIT` (Docker Compose).

```bash
cd src/shopINIT
# запуск всех сервисов
docker compose up -d

# остановка
docker compose down

# логи
docker compose logs -f [имя_сервиса]

# пересборка контейнеров
docker compose up -d --build
```

## Порты

| Сервис | Порт | Назначение |
| ------ | ---- | ---------- |
| `postgres` | 10009 | БД `shopAPI` |
| `postgres_auth` | 10010 | БД `shopAUTH` |
| `shop_auth` | 8081 / 9090 | HTTP / gRPC сервиса аутентификации |
| `shop_api` | 10000 | Основной экземпляр API |
| `shop_api_read1` | 10001 | Реплика API (чтение) |
| `shop_api_read2` | 10002 | Реплика API (чтение) |
| `shop_ui` | 10011 | Фронтенд |
| `nginx` | 10006 / 10007 | HTTP / HTTPS (reverse-proxy) |
| `pgadmin` | 10008 | Веб-интерфейс управления PostgreSQL |

## Конфигурация

Сервисы настраиваются через переменные окружения:

- `SPRING_DATASOURCE_URL` / `SPRING_DATASOURCE_USERNAME` / `SPRING_DATASOURCE_PASSWORD` — подключение к PostgreSQL
- `GRPC_SERVER_PORT` — порт gRPC-сервера `shopAUTH` (по умолчанию 9090)
- `GRPC_CLIENT_AUTH_SERVICE_ADDRESS` — адрес gRPC-сервиса аутентификации для `shopAPI` (например, `static://shop_auth:9090`)

## Аутентификация и авторизация

- `shopAPI` принимает запросы с JWT в заголовке **Authorization**.
- Middleware (`AuthInterceptor`) проверяет валидность токена, обращаясь к `shopAUTH` по gRPC; при успехе запрос проходит в контроллер, иначе возвращается `401`.
- `shopAUTH` регистрирует/аутентифицирует пользователей, выдаёт и валидирует JWT, сбрасывает и меняет пароль.

## API

`shopAPI` предоставляет REST-эндпоинты для управления:

- продуктами (CRUD)
- клиентами (CRUD)
- поставщиками (CRUD)
- изображениями продуктов

Наличие зависимостей и спецификация эндпоинтов доступны через **Swagger UI** (springdoc-openapi).

## Базы данных

- `shopAPI` — БД магазина (товары, клиенты, поставщики)
- `shopAUTH` — БД пользователей и сессий

SQL-скрипты инициализации выполняются автоматически при первом запуске контейнеров (папки `src/sql`).

## Лицензия

Учебный проект. Используйте в образовательных целях.
