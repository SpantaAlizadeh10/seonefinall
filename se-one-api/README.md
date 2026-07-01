# Se One Academy — Backend API (C# / ASP.NET Core 8)

بک‌اند REST API برای اپ آموزش زبان انگلیسی Se On Academy.

## پیش‌نیاز

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)

## اجرا

```bash
cd se-one-api
dotnet restore
dotnet run --project SeOne.Api
```

API روی **http://localhost:5000** (یا پورت نمایش‌داده‌شده) اجرا می‌شود.

Swagger UI: **http://localhost:5000/swagger**

## ساختار پروژه

```
se-one-api/
├── SeOne.Api/              # Web API — Controllers, Program.cs
├── SeOne.Application/      # DTOs, Interfaces
├── SeOne.Domain/           # Entity Models
├── SeOne.Infrastructure/   # EF Core, Services, Seed Data
└── SeOne.sln
```

## احراز هویت

JWT Bearer Token. برای endpointهای محافظت‌شده:

```
Authorization: Bearer {token}
```

### کاربر دمو

| فیلد | مقدار |
|------|-------|
| Email | sepanta@seone.academy |
| Phone | +989121234567 |
| Password | 123456 |

## API Endpoints

### Auth (بدون توکن)
| Method | Endpoint | توضیح |
|--------|----------|-------|
| POST | `/api/auth/login` | ورود با ایمیل/شماره + رمز |
| POST | `/api/auth/request-otp` | درخواست کد OTP |
| POST | `/api/auth/verify-otp` | تأیید OTP و ورود |

### Catalog (عمومی)
| Method | Endpoint | توضیح |
|--------|----------|-------|
| GET | `/api/catalog/articles?category=` | لیست مقالات |
| GET | `/api/catalog/articles/featured` | مقاله ویژه |
| GET | `/api/catalog/articles/{id}` | جزئیات مقاله |
| GET | `/api/catalog/oxford` | اخبار Oxford |
| GET | `/api/catalog/word-of-the-day` | واژه روز |
| GET | `/api/catalog/categories` | دسته‌بندی‌ها |

### Classes (نیاز به توکن)
| Method | Endpoint | توضیح |
|--------|----------|-------|
| GET | `/api/classes` | لیست کلاس‌ها |
| GET | `/api/classes/upcoming` | جلسه بعدی |
| GET | `/api/classes/tasks` | تکالیف |
| GET | `/api/classes/comments/latest` | آخرین نظر استاد |
| GET | `/api/teachers` | لیست اساتید |

### Dashboard (نیاز به توکن)
| Method | Endpoint | توضیح |
|--------|----------|-------|
| GET | `/api/dashboard` | داده‌های داشبورد |

### Progress (نیاز به توکن)
| Method | Endpoint | توضیح |
|--------|----------|-------|
| GET | `/api/progress` | پیشرفت، مهارت‌ها، آزمون‌ها |

### AI (نیاز به توکن)
| Method | Endpoint | توضیح |
|--------|----------|-------|
| GET | `/api/ai/modes` | حالت‌های AI |
| GET | `/api/ai/prompts?mode=` | پیشنهادها |
| GET | `/api/ai/sessions` | گفتگوهای اخیر |
| POST | `/api/ai/chat` | ارسال پیام |

### Health
| Method | Endpoint | توضیح |
|--------|----------|-------|
| GET | `/api/health` | وضعیت سرویس |

## اتصال به Frontend

در Next.js یک فایل `.env.local` بساز:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## دیتابیس

SQLite — فایل `seone.db` در پوشه `SeOne.Api` ساخته می‌شود.
داده‌های اولیه (seed) خودکار بارگذاری می‌شوند.

## CORS

فرانت‌اند `localhost:3000` و `localhost:3001` مجاز هستند.
