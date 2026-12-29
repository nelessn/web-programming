# Acoustic Guard — Лабораторна робота 12

REST API на Express 5 + MongoDB Atlas (Mongoose 9) з CRUD, фільтрацією, сортуванням, пагінацією та Aggregation Pipelines.

## Запуск локально
1. Скопіюйте `.env.example` у `.env` та вкажіть свій `MONGODB_URI`.
2. Встановіть залежності: `npm install`
3. Наповніть базу тестовими даними (30 датчиків): `npm run seed`
4. Запустіть сервер: `npm start` (або `npm run dev`)

## Змінні середовища на Render
- `PORT=3000`
- `MONGODB_URI=mongodb+srv://USER:PASSWORD@HOST/acoustic_guard?retryWrites=true&w=majority`
- `MONGODB_DB=acoustic_guard`
- `SEED_ON_START=true`
- `CORS_ORIGIN=http://localhost:4200`
