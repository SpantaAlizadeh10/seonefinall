using Microsoft.EntityFrameworkCore;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;
using SeOne.Infrastructure.Data;

namespace SeOne.Infrastructure.Services;

public class ProgressService : IProgressService
{
    private readonly AppDbContext _db;

    public ProgressService(AppDbContext db) => _db = db;

    public async Task<ProgressDto?> GetProgressAsync(Guid userId, CancellationToken ct = default)
    {
        var user = await _db.Users.FindAsync([userId], ct);
        if (user is null) return null;

        var skills = await _db.SkillProgresses.Where(s => s.UserId == userId).ToListAsync(ct);
        var exams = await _db.ExamScores.Where(e => e.UserId == userId).OrderByDescending(e => e.TakenAt).ToListAsync(ct);
        var achievements = await _db.Achievements.Where(a => a.UserId == userId).ToListAsync(ct);
        var goals = await _db.WeeklyGoals.Where(g => g.UserId == userId).ToListAsync(ct);

        return new ProgressDto(
            new LevelDto(user.CurrentLevel, "Intermediate", "متوسط", 64, "B2", 1240, 86, user.Streak),
            new List<CefrLevelDto>
            {
                new("A1", "Beginner", "مبتدی", "completed"),
                new("A2", "Elementary", "پایه", "completed"),
                new("B1", "Intermediate", "متوسط", "current"),
                new("B2", "Upper-Int.", "بالای متوسط", "locked"),
                new("C1", "Advanced", "پیشرفته", "locked"),
            },
            skills.Select(s => new SkillDetailDto(
                s.Name, s.NameEn, s.Progress, s.Color, s.Sessions,
                FormatRelativeTime(s.LastPractice), s.Trend)).ToList(),
            new List<MonthlyDataDto>
            {
                new("دی", 12, 80), new("بهمن", 18, 120), new("اسفند", 15, 95),
                new("فروردین", 22, 150), new("اردیبهشت", 19, 130), new("خرداد", 25, 180),
            },
            exams.Select(e => new ExamScoreDto(
                e.Id, e.Title, e.TakenAt.ToLocalTime().ToString("d"),
                e.Score, e.MaxScore, e.Type)).ToList(),
            achievements.Select(a => new AchievementDto(
                a.Id, a.Title, a.Description, a.Icon, a.Unlocked,
                a.UnlockedAt?.ToLocalTime().ToString("d"))).ToList(),
            goals.Select(g => new WeeklyGoalDto(
                g.Id, g.Label, g.Current, g.Target, g.Unit)).ToList()
        );
    }

    private static string FormatRelativeTime(DateTime dt)
    {
        var diff = DateTime.UtcNow - dt;
        if (diff.TotalDays < 1) return "امروز";
        if (diff.TotalDays < 2) return "دیروز";
        return $"{(int)diff.TotalDays} روز پیش";
    }
}
