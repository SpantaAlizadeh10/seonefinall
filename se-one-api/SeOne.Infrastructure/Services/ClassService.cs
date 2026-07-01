using Microsoft.EntityFrameworkCore;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;
using SeOne.Infrastructure.Data;

namespace SeOne.Infrastructure.Services;

public class ClassService : IClassService
{
    private readonly AppDbContext _db;

    public ClassService(AppDbContext db) => _db = db;

    public async Task<List<ClassDto>> GetClassesAsync(Guid userId, CancellationToken ct = default)
    {
        var courses = await _db.Courses.Include(c => c.Teacher).Include(c => c.Sessions).ToListAsync(ct);
        var now = DateTime.UtcNow;

        return courses.Select(c =>
        {
            var next = c.Sessions.Where(s => s.ScheduledAt > now).OrderBy(s => s.ScheduledAt).FirstOrDefault();
            return new ClassDto(
                c.Id, c.Title,
                c.Teacher?.NameEn ?? "", c.Teacher?.Avatar ?? "",
                c.Color, c.Progress, c.TotalSessions, c.CompletedSessions,
                next is null ? null : new NextSessionDto(
                    next.ScheduledAt.ToLocalTime().ToString("d"),
                    next.ScheduledAt.ToLocalTime().ToString("HH:mm"),
                    next.Topic,
                    next.ScheduledAt.Date == now.Date),
                c.Status);
        }).ToList();
    }

    public async Task<UpcomingSessionDto?> GetUpcomingSessionAsync(Guid userId, CancellationToken ct = default)
    {
        var session = await _db.Sessions
            .Include(s => s.Course!).ThenInclude(c => c.Teacher)
            .Where(s => s.ScheduledAt > DateTime.UtcNow)
            .OrderBy(s => s.ScheduledAt)
            .FirstOrDefaultAsync(ct);

        if (session?.Course is null) return null;

        var diff = session.ScheduledAt - DateTime.UtcNow;
        var startsIn = diff.TotalHours < 1
            ? $"{(int)diff.TotalMinutes} دقیقه دیگر"
            : $"{(int)diff.TotalHours} ساعت دیگر";

        return new UpcomingSessionDto(
            session.CourseId,
            session.Course.Title,
            session.Course.Teacher?.NameEn ?? "",
            session.ScheduledAt.Date == DateTime.UtcNow.Date ? "امروز" : session.ScheduledAt.ToLocalTime().ToString("d"),
            session.ScheduledAt.ToLocalTime().ToString("HH:mm"),
            session.Topic,
            startsIn,
            session.RoomLink ?? "#");
    }

    public async Task<List<TeacherDto>> GetTeachersAsync(Guid userId, CancellationToken ct = default)
    {
        var teachers = await _db.Teachers.ToListAsync(ct);
        var sessionCounts = await _db.Sessions
            .Include(s => s.Course)
            .GroupBy(s => s.Course!.TeacherId)
            .Select(g => new { TeacherId = g.Key, Count = g.Count() })
            .ToListAsync(ct);

        return teachers.Select(t => new TeacherDto(
            t.Id, t.Name, t.NameEn, t.Avatar, t.Specialty,
            sessionCounts.FirstOrDefault(s => s.TeacherId == t.Id)?.Count ?? 0,
            t.Rating,
            t.Status == "active" ? "دیروز" : "۲ هفته پیش",
            t.Status)).ToList();
    }

    public async Task<List<TaskDto>> GetTasksAsync(Guid userId, CancellationToken ct = default)
    {
        return await _db.Tasks
            .Where(t => t.UserId == userId && !t.IsCompleted)
            .Select(t => new TaskDto(t.Id, t.Title, t.CourseTitle,
                t.DueDate.ToLocalTime().ToString("d"), t.Urgent))
            .ToListAsync(ct);
    }

    public async Task<TeacherCommentDto?> GetLatestCommentAsync(Guid userId, CancellationToken ct = default)
    {
        var comment = await _db.TeacherComments
            .Include(c => c.Teacher)
            .Where(c => c.UserId == userId)
            .OrderByDescending(c => c.CreatedAt)
            .FirstOrDefaultAsync(ct);

        if (comment is null) return null;

        return new TeacherCommentDto(
            comment.Teacher?.NameEn ?? "",
            comment.Teacher?.Avatar ?? "",
            comment.CourseTitle,
            comment.Message,
            comment.CreatedAt.ToLocalTime().ToString("g"),
            comment.Type);
    }
}
