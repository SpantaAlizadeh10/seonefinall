# Se One Academy — Frontend

اپ موبایل-اول آموزش زبان انگلیسی (RTL / فارسی).

## پیش‌نیاز

- Node.js 20+
- بک‌اند در حال اجرا: `../se-one-api` (اختیاری — بدون API از mock استفاده می‌شود)

## اجرا

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

باز کنید: http://localhost:3000

## اتصال به API

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## ساختار مهم

```
app/                  صفحات (App Router)
components/           UI components
lib/api/              لایه اتصال به C# API
lib/mock-*.ts         داده fallback
context/AuthContext   احراز هویت
hooks/useApiData      fetch + mock fallback
```

## ورود دمو

- Email: `sepanta@seone.academy`
- Password: `123456`

راهنمای کامل تحویل: [`../HANDOFF.md`](../HANDOFF.md)
