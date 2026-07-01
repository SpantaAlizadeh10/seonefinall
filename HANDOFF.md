# Se One Academy — راهنمای تحویل پروژه

پروژه کامل آموزش زبان انگلیسی **Se One Academy** شامل فرانت‌اند (Next.js) و بک‌اند (ASP.NET Core 8) است.

## ساختار پوشه‌ها

```
Se One/
├── se-one/          ← Frontend (Next.js 16 + React 19 + Tailwind v4)
├── se-one-api/      ← Backend (ASP.NET Core 8 + EF Core + SQLite)
└── HANDOFF.md       ← همین فایل
```

---

## شروع سریع (هر دو سرویس)

### ۱. بک‌اند (C#)

```bash
cd se-one-api
dotnet restore
dotnet run --project SeOne.Api
```

- API: http://localhost:5000
- Swagger: http://localhost:5000/swagger
- Health: http://localhost:5000/api/health

### ۲. فرانت‌اند (Next.js)

```bash
cd se-one
cp .env.local.example .env.local
npm install
npm run dev
```

- UI: http://localhost:3000

---

## کاربر دمو

| فیلد | مقدار |
|------|-------|
| Email | `sepanta@seone.academy` |
| Phone | `+989121234567` |
| Password | `123456` |
| OTP (دمو) | `1234` |

---

## معماری بک‌اند (Clean Architecture)

```
SeOne.Api/              Controllers, Program.cs, Swagger, CORS
SeOne.Application/      DTOs, Interfaces (قرارداد سرویس‌ها)
SeOne.Domain/           Entity Models
SeOne.Infrastructure/   EF Core DbContext, Services, DbSeeder
```

### دیتابیس
- SQLite — فایل `seone.db` در `SeOne.Api/` خودکار ساخته می‌شود
- Seed data در `SeOne.Infrastructure/Data/DbSeeder.cs`

### احراز هویت
- JWT Bearer Token
- تنظیمات در `appsettings.json` → بخش `Jwt`
- Endpointهای عمومی: Auth + Catalog
- Endpointهای محافظت‌شده: Classes, Dashboard, Progress, AI

---

## اتصال Frontend ↔ Backend

### لایه API در فرانت (`se-one/lib/api/`)

| فایل | نقش |
|------|-----|
| `client.ts` | `apiFetch` — درخواست HTTP + JWT header |
| `types.ts` | TypeScript types مطابق C# DTOs |
| `services.ts` | `authApi`, `catalogApi`, `classesApi`, ... |
| `auth-storage.ts` | ذخیره token/user در localStorage |

### Context و Hooks

| فایل | نقش |
|------|-----|
| `context/AuthContext.tsx` | login, OTP, logout |
| `hooks/useApiData.ts` | fetch از API + fallback به mock اگر API offline باشد |

### متغیر محیطی

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## صفحات فرانت

| Route | Component | API Endpoint |
|-------|-----------|--------------|
| `/login` | `LoginFlow` | `POST /api/auth/login`, `request-otp`, `verify-otp` |
| `/` | `HomeContent` | `GET /api/catalog/*` |
| `/classes` | `ClassesContent` | `GET /api/classes`, `/teachers` |
| `/dashboard` | `DashboardContent` | `GET /api/dashboard` |
| `/progress` | `ProgressContent` | `GET /api/progress` |
| `/ai` | `AIContent` | `GET /api/ai/*`, `POST /api/ai/chat` |

---

## Mock Data (Fallback)

اگر API در دسترس نباشد، UI با داده mock کار می‌کند و بنر زرد نمایش داده می‌شود.

فایل‌های mock در `se-one/lib/mock-*.ts`:
- `mock-catalog.ts`, `mock-classes.ts`, `mock-dashboard.ts`
- `mock-progress.ts`, `mock-ai.ts`

---

## کارهای پیشنهادی برای توسعه‌دهنده C#

### اولویت بالا
1. **اتصال AI واقعی** — `AiService.cs` الان پاسخ mock برمی‌گرداند؛ OpenAI/Azure OpenAI وصل کنید
2. **OTP واقعی** — `AuthService.cs` کد OTP را log می‌کند؛ SMS gateway (Kavenegar, etc.) اضافه کنید
3. **Google OAuth** — دکمه Google در UI هست ولی backend ندارد

### اولویت متوسط
4. **Migration** — از `EnsureCreated` به EF Migrations مهاجرت کنید
5. **Pagination** — لیست مقالات و کلاس‌ها
6. **File upload** — تکالیف ویدیویی/صوتی
7. **Push notifications** — badgeهای sidebar

### اولویت پایین
8. **Unit/Integration tests** — xUnit + WebApplicationFactory
9. **Docker** — Dockerfile برای API + docker-compose با frontend
10. **Production config** — PostgreSQL/SQL Server به‌جای SQLite

---

## Design System

| Token | مقدار |
|-------|-------|
| Navy | `#1a3a6e` |
| Teal | `#006d5b` |
| Gold | `#e9c46a` |
| Input bg | `#d9e8ed` |
| Font | Vazirmatn |
| Direction | RTL (`dir="rtl"`) |
| Mobile shell | `max-w-[420px]`, `h-[100dvh]` |

---

## CORS

فرانت روی `localhost:3000` و `3001` مجاز است (`Program.cs`).

---

## مستندات بیشتر

- Backend API: `se-one-api/README.md`
- Swagger UI: http://localhost:5000/swagger (بعد از run)

---

## نکات برای IDE

- **Visual Studio / Rider**: Solution file → `se-one-api/SeOne.sln`
- **VS Code**: Extension C# Dev Kit + REST Client برای تست API
- **Frontend**: Cursor/VS Code با ESLint + Tailwind IntelliSense
