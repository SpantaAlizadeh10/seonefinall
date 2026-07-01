namespace SeOne.Domain.Entities;

public class User
{
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? Phone { get; set; }
    public string PasswordHash { get; set; } = string.Empty;
    public string Grade { get; set; } = string.Empty;
    public string Avatar { get; set; } = string.Empty;
    public int Streak { get; set; }
    public string CurrentLevel { get; set; } = "B1";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class Teacher
{
    public string Id { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public string Avatar { get; set; } = string.Empty;
    public string Specialty { get; set; } = string.Empty;
    public double Rating { get; set; }
    public string Status { get; set; } = "active";
}

public class Course
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string TeacherId { get; set; } = string.Empty;
    public string Color { get; set; } = "#1a3a6e";
    public int Progress { get; set; }
    public int TotalSessions { get; set; }
    public int CompletedSessions { get; set; }
    public string Status { get; set; } = "active";
    public Teacher? Teacher { get; set; }
    public ICollection<Session> Sessions { get; set; } = [];
}

public class Session
{
    public Guid Id { get; set; }
    public string CourseId { get; set; } = string.Empty;
    public string Topic { get; set; } = string.Empty;
    public DateTime ScheduledAt { get; set; }
    public string? RoomLink { get; set; }
    public Course? Course { get; set; }
}

public class TaskItem
{
    public string Id { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public string CourseId { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string CourseTitle { get; set; } = string.Empty;
    public DateTime DueDate { get; set; }
    public bool Urgent { get; set; }
    public bool IsCompleted { get; set; }
}

public class TeacherComment
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string TeacherId { get; set; } = string.Empty;
    public string CourseTitle { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public string Type { get; set; } = "feedback";
    public DateTime CreatedAt { get; set; }
    public Teacher? Teacher { get; set; }
}

public class Article
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Excerpt { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string CategoryLabel { get; set; } = string.Empty;
    public string Author { get; set; } = string.Empty;
    public string? Tag { get; set; }
    public string Color { get; set; } = "#1a3a6e";
    public bool Featured { get; set; }
    public bool IsOxford { get; set; }
    public int ReadTimeMinutes { get; set; }
    public DateTime PublishedAt { get; set; }
}

public class WordOfTheDay
{
    public Guid Id { get; set; }
    public string Word { get; set; } = string.Empty;
    public string Phonetic { get; set; } = string.Empty;
    public string Meaning { get; set; } = string.Empty;
    public string Example { get; set; } = string.Empty;
    public DateTime Date { get; set; }
}

public class SkillProgress
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string NameEn { get; set; } = string.Empty;
    public int Progress { get; set; }
    public string Color { get; set; } = string.Empty;
    public int Sessions { get; set; }
    public int Trend { get; set; }
    public DateTime LastPractice { get; set; }
}

public class ExamScore
{
    public string Id { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public double Score { get; set; }
    public double MaxScore { get; set; }
    public string Type { get; set; } = string.Empty;
    public DateTime TakenAt { get; set; }
}

public class Achievement
{
    public string Id { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public bool Unlocked { get; set; }
    public DateTime? UnlockedAt { get; set; }
}

public class WeeklyGoal
{
    public string Id { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public string Label { get; set; } = string.Empty;
    public double Current { get; set; }
    public double Target { get; set; }
    public string Unit { get; set; } = string.Empty;
}

public class ActivityLog
{
    public string Id { get; set; } = string.Empty;
    public Guid UserId { get; set; }
    public string Text { get; set; } = string.Empty;
    public string Icon { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

public class AiChatSession
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Mode { get; set; } = "conversation";
    public DateTime CreatedAt { get; set; }
    public ICollection<AiChatMessage> Messages { get; set; } = [];
}

public class AiChatMessage
{
    public Guid Id { get; set; }
    public Guid SessionId { get; set; }
    public string Role { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public AiChatSession? Session { get; set; }
}

public class OtpCode
{
    public Guid Id { get; set; }
    public string Identifier { get; set; } = string.Empty;
    public string Code { get; set; } = string.Empty;
    public DateTime ExpiresAt { get; set; }
    public bool IsUsed { get; set; }
}
