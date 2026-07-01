using Microsoft.EntityFrameworkCore;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;
using SeOne.Infrastructure.Data;

namespace SeOne.Infrastructure.Services;

public class DashboardService : IDashboardService
{
    private readonly AppDbContext _db;

    public DashboardService(AppDbContext db) => _db = db;

    public async Task<DashboardDto?> GetDashboardAsync(Guid userId, CancellationToken ct = default)
    {
        var user = await _db.Users.FindAsync([userId], ct);
        if (user is null) return null;

        var skills = await _db.SkillProgresses.Where(s => s.UserId == userId).ToListAsync(ct);
        var activities = await _db.ActivityLogs.Where(a => a.UserId == userId)
            .OrderByDescending(a => a.CreatedAt).Take(4).ToListAsync(ct);
        var tasks = await _db.Tasks.Where(t => t.UserId == userId && !t.IsCompleted).ToListAsync(ct);
        var nextSession = await _db.Sessions
            .Include(s => s.Course)
            .Where(s => s.ScheduledAt > DateTime.UtcNow)
            .OrderBy(s => s.ScheduledAt)
            .FirstOrDefaultAsync(ct);

        var events = new List<TodayEventDto>();
        if (nextSession?.Course is not null)
        {
            events.Add(new TodayEventDto("1",
                nextSession.ScheduledAt.ToLocalTime().ToString("HH:mm"),
                nextSession.Course.Title,
                nextSession.Topic,
                "class", nextSession.Course.Color));
        }
        foreach (var task in tasks.Where(t => t.Urgent))
        {
            events.Add(new TodayEventDto(task.Id,
                task.DueDate.ToLocalTime().ToString("HH:mm"),
                "مهلت تکلیف", task.Title, "deadline", "#e9c46a"));
        }

        return new DashboardDto(
            new UserDto(user.Id, user.Name, user.Email, user.Grade, user.Avatar, user.Streak, user.CurrentLevel),
            new OverallProgressDto(64, "پیشرفت این ترم", 40, 62),
            new List<StatDto>
            {
                new("کلاس فعال", "3", null, new TrendDto("neutral", "بدون تغییر"), "book"),
                new("ساعت تمرین", "8.5", "ساعت", new TrendDto("up", "+2 نسبت به هفته قبل"), "clock"),
                new("واژگان جدید", "120", "کلمه", new TrendDto("up", "+18 این هفته"), "star"),
                new("روز متوالی", user.Streak.ToString(), "روز", new TrendDto("up", "رکورد شخصی!"), "fire"),
            },
            events,
            new List<WeeklyStudyDto>
            {
                new("ش", 1.5), new("ی", 2), new("د", 0.5), new("س", 3),
                new("چ", 1), new("پ", 2.5), new("ج", 0),
            },
            activities.Select(a => new ActivityDto(a.Id, a.Text,
                FormatRelativeTime(a.CreatedAt), a.Icon)).ToList(),
            skills.Select(s => new SkillSummaryDto(s.Name, s.Progress, s.Color)).ToList()
        );
    }

    private static string FormatRelativeTime(DateTime dt)
    {
        var diff = DateTime.UtcNow - dt;
        if (diff.TotalHours < 1) return $"{(int)diff.TotalMinutes} دقیقه پیش";
        if (diff.TotalDays < 1) return $"{(int)diff.TotalHours} ساعت پیش";
        if (diff.TotalDays < 2) return "دیروز";
        return $"{(int)diff.TotalDays} روز پیش";
    }
}
