using Microsoft.EntityFrameworkCore;
using SeOne.Domain.Entities;

namespace SeOne.Infrastructure.Data;

public static class DbSeeder
{
    public static readonly Guid DemoUserId = Guid.Parse("11111111-1111-1111-1111-111111111111");

    public static async Task SeedAsync(AppDbContext db)
    {
        if (await db.Users.AnyAsync()) return;

        var now = DateTime.UtcNow;

        db.Users.Add(new User
        {
            Id = DemoUserId,
            Name = "سپنتا",
            Email = "sepanta@seone.academy",
            Phone = "+989121234567",
            PasswordHash = HashPassword("123456"),
            Grade = "سطح B1 — Intermediate",
            Avatar = "س",
            Streak = 12,
            CurrentLevel = "B1",
        });

        var teachers = new[]
        {
            new Teacher { Id = "sarah", Name = "سارا جانسون", NameEn = "Ms. Sarah Johnson", Avatar = "S", Specialty = "مکالمه و تلفظ", Rating = 4.9, Status = "active" },
            new Teacher { Id = "david", Name = "دیوید چن", NameEn = "Mr. David Chen", Avatar = "D", Specialty = "آیلتس و آکادمیک", Rating = 4.8, Status = "active" },
            new Teacher { Id = "emily", Name = "امیلی پارکر", NameEn = "Ms. Emily Parker", Avatar = "E", Specialty = "گرامر و نوشتار", Rating = 4.7, Status = "active" },
            new Teacher { Id = "james", Name = "جیمز ویلسون", NameEn = "Mr. James Wilson", Avatar = "J", Specialty = "انگلیسی تجاری", Rating = 4.9, Status = "past" },
        };
        db.Teachers.AddRange(teachers);

        var courses = new[]
        {
            new Course { Id = "conversation-b1", Title = "مکالمه انگلیسی — سطح B1", TeacherId = "sarah", Color = "#1a3a6e", Progress = 68, TotalSessions = 24, CompletedSessions = 16, Status = "active" },
            new Course { Id = "ielts-writing", Title = "آیلتس — مهارت نوشتاری", TeacherId = "david", Color = "#006d5b", Progress = 45, TotalSessions = 20, CompletedSessions = 9, Status = "active" },
            new Course { Id = "grammar-intermediate", Title = "گرامر — سطح متوسط", TeacherId = "emily", Color = "#769382", Progress = 82, TotalSessions = 18, CompletedSessions = 15, Status = "active" },
            new Course { Id = "business-english", Title = "انگلیسی تجاری", TeacherId = "james", Color = "#e9c46a", Progress = 100, TotalSessions = 12, CompletedSessions = 12, Status = "completed" },
        };
        db.Courses.AddRange(courses);

        db.Sessions.Add(new Session
        {
            Id = Guid.NewGuid(),
            CourseId = "conversation-b1",
            Topic = "Daily Routines & Small Talk",
            ScheduledAt = now.Date.AddHours(16).AddMinutes(30),
            RoomLink = "https://meet.seone.academy/conversation-b1",
        });

        db.Tasks.AddRange(
            new TaskItem { Id = "1", UserId = DemoUserId, CourseId = "conversation-b1", Title = "ضبط ویدیو ۲ دقیقه‌ای — معرفی خودت", CourseTitle = "مکالمه انگلیسی — سطح B1", DueDate = now.AddDays(1), Urgent = true },
            new TaskItem { Id = "2", UserId = DemoUserId, CourseId = "ielts-writing", Title = "تمرین Writing Task 1 — نمودار", CourseTitle = "آیلتس — مهارت نوشتاری", DueDate = now.AddDays(3), Urgent = false }
        );

        db.TeacherComments.Add(new TeacherComment
        {
            Id = Guid.NewGuid(),
            UserId = DemoUserId,
            TeacherId = "sarah",
            CourseTitle = "مکالمه انگلیسی — سطح B1",
            Message = "Great job on today's speaking practice! Your fluency has improved a lot. Try to use more linking words like 'however' and 'although' in your sentences.",
            Type = "feedback",
            CreatedAt = now.AddDays(-1),
        });

        db.Articles.AddRange(
            new Article { Id = "feat-1", Title = "چطور با خواندن اخبار انگلیسی، همزمان IELTS هم بالا ببریم؟", Excerpt = "روزنامه‌خوانی روزانه یکی از سریع‌ترین راه‌ها برای تقویت واژگان آکادمیک و درک مطلب است.", Content = "...", Category = "articles", CategoryLabel = "مقاله ویژه", Author = "تیم Se On", Tag = "IELTS", Color = "#1a3a6e", Featured = true, ReadTimeMinutes = 6, PublishedAt = now.AddDays(-3) },
            new Article { Id = "ox-1", Title = "واژه سال ۲۰۲۵ Oxford: «Brain rot»", Excerpt = "دانشگاه آکسفورد «brain rot» را به‌عنوان واژه سال انتخاب کرد.", Content = "...", Category = "oxford", CategoryLabel = "Oxford", Author = "Oxford University Press", Tag = "Word of the Year", Color = "#002147", IsOxford = true, ReadTimeMinutes = 3, PublishedAt = now.AddDays(-3) },
            new Article { Id = "ox-2", Title = "به‌روزرسانی OED: ۵۰۰ واژه جدید مرتبط با AI", Excerpt = "فرهنگ لغت انگلیسی آکسفورد واژگان جدیدی اضافه کرد.", Content = "...", Category = "oxford", CategoryLabel = "Oxford", Author = "OED Online", Tag = "OED Update", Color = "#002147", IsOxford = true, ReadTimeMinutes = 4, PublishedAt = now.AddDays(-7) },
            new Article { Id = "a-1", Title = "۱۰ اشتباه رایج فارسی‌زبان‌ها در Speaking", Excerpt = "از overuse کردن «very» تا ترجمه تحت‌اللفظی.", Content = "...", Category = "tips", CategoryLabel = "نکته آموزشی", Author = "Ms. Sarah Johnson", Tag = "Speaking", Color = "#006d5b", ReadTimeMinutes = 5, PublishedAt = now.AddDays(-5) },
            new Article { Id = "a-2", Title = "تفاوت British vs American English", Excerpt = "lift یا elevator؟ biscuit یا cookie؟", Content = "...", Category = "culture", CategoryLabel = "فرهنگ زبانی", Author = "Mr. James Wilson", Tag = "Culture", Color = "#769382", ReadTimeMinutes = 7, PublishedAt = now.AddDays(-8) }
        );

        db.WordsOfTheDay.Add(new WordOfTheDay
        {
            Id = Guid.NewGuid(),
            Word = "resilient",
            Phonetic = "/rɪˈzɪliənt/",
            Meaning = "تاب‌آور",
            Example = "She is resilient and never gives up.",
            Date = now.Date,
        });

        var skills = new[] { ("مکالمه", "Speaking", 72, "#1a3a6e", 16, 8), ("گرامر", "Grammar", 65, "#006d5b", 15, 5), ("شنیداری", "Listening", 58, "#769382", 10, 3), ("نوشتار", "Writing", 50, "#e9c46a", 9, 12), ("واژگان", "Vocabulary", 78, "#3B82F6", 20, 15), ("تلفظ", "Pronunciation", 55, "#8B5CF6", 8, 2) };
        foreach (var (name, nameEn, progress, color, sessions, trend) in skills)
        {
            db.SkillProgresses.Add(new SkillProgress { Id = Guid.NewGuid(), UserId = DemoUserId, Name = name, NameEn = nameEn, Progress = progress, Color = color, Sessions = sessions, Trend = trend, LastPractice = now.AddDays(-2) });
        }

        db.ExamScores.AddRange(
            new ExamScore { Id = "1", UserId = DemoUserId, Title = "IELTS Speaking Mock", Score = 6.5, MaxScore = 9, Type = "speaking", TakenAt = now.AddDays(-5) },
            new ExamScore { Id = "2", UserId = DemoUserId, Title = "Grammar Quiz — Unit 5", Score = 18, MaxScore = 20, Type = "grammar", TakenAt = now.AddDays(-10) }
        );

        db.Achievements.AddRange(
            new Achievement { Id = "1", UserId = DemoUserId, Title = "۱۰ روز متوالی", Description = "۱۰ روز پشت سر هم تمرین کردی", Icon = "🔥", Unlocked = true, UnlockedAt = now.AddDays(-5) },
            new Achievement { Id = "2", UserId = DemoUserId, Title = "واژه‌ساز", Description = "۱۰۰۰ واژه یاد گرفتی", Icon = "📚", Unlocked = true, UnlockedAt = now.AddDays(-20) },
            new Achievement { Id = "3", UserId = DemoUserId, Title = "نویسنده", Description = "۱۰ انشا نوشتی", Icon = "✍️", Unlocked = false }
        );

        db.WeeklyGoals.AddRange(
            new WeeklyGoal { Id = "1", UserId = DemoUserId, Label = "ساعت تمرین", Current = 6.5, Target = 10, Unit = "ساعت" },
            new WeeklyGoal { Id = "2", UserId = DemoUserId, Label = "واژه جدید", Current = 18, Target = 25, Unit = "کلمه" },
            new WeeklyGoal { Id = "3", UserId = DemoUserId, Label = "جلسه مکالمه", Current = 2, Target = 3, Unit = "جلسه" }
        );

        db.ActivityLogs.AddRange(
            new ActivityLog { Id = "1", UserId = DemoUserId, Text = "تکلیف Speaking — ویدیو معرفی تحویل داده شد", Icon = "check", CreatedAt = now.AddHours(-2) },
            new ActivityLog { Id = "2", UserId = DemoUserId, Text = "Ms. Sarah بازخورد جدید گذاشت", Icon = "comment", CreatedAt = now.AddDays(-1) },
            new ActivityLog { Id = "3", UserId = DemoUserId, Text = "نمره آزمون گرامر: ۱۸ از ۲۰", Icon = "grade", CreatedAt = now.AddDays(-2) }
        );

        await db.SaveChangesAsync();
    }

    internal static string HashPassword(string password) =>
        Convert.ToBase64String(System.Security.Cryptography.SHA256.HashData(
            System.Text.Encoding.UTF8.GetBytes(password)));
}
