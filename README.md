# Unique Places

Клиентская часть приложения для поиска и сохранения уникальных мест.

## Стек

- Angular 21 (standalone-компоненты, signals, zoneless)
- Leaflet + OpenStreetMap
- Angular Router, HttpClient, Signal Forms

## Запуск

Для работы приложения нужен бэкенд на `http://localhost:3000`.

```bash
npm install
npm start
```

Приложение откроется на `http://localhost:4200`.

## Сборка

```bash
npm run build
```

Результат сборки сохраняется в `dist/unique-places`.

## Страницы

- `/login` — вход
- `/places` — каталог мест с фильтром по категориям
- `/favorites` — избранные места
- `/map` — карта мест с фильтром по категориям
- `/404` — страница «не найдено»
