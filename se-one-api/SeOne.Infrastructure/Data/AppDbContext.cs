using Microsoft.EntityFrameworkCore;
using SeOne.Domain.Entities;

namespace SeOne.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Teacher> Teachers => Set<Teacher>();
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Session> Sessions => Set<Session>();
    public DbSet<TaskItem> Tasks => Set<TaskItem>();
    public DbSet<TeacherComment> TeacherComments => Set<TeacherComment>();
    public DbSet<Article> Articles => Set<Article>();
    public DbSet<WordOfTheDay> WordsOfTheDay => Set<WordOfTheDay>();
    public DbSet<SkillProgress> SkillProgresses => Set<SkillProgress>();
    public DbSet<ExamScore> ExamScores => Set<ExamScore>();
    public DbSet<Achievement> Achievements => Set<Achievement>();
    public DbSet<WeeklyGoal> WeeklyGoals => Set<WeeklyGoal>();
    public DbSet<ActivityLog> ActivityLogs => Set<ActivityLog>();
    public DbSet<AiChatSession> AiChatSessions => Set<AiChatSession>();
    public DbSet<AiChatMessage> AiChatMessages => Set<AiChatMessage>();
    public DbSet<OtpCode> OtpCodes => Set<OtpCode>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasKey(u => u.Id);
        modelBuilder.Entity<Teacher>().HasKey(t => t.Id);
        modelBuilder.Entity<Course>().HasKey(c => c.Id);
        modelBuilder.Entity<Session>().HasKey(s => s.Id);
        modelBuilder.Entity<TaskItem>().HasKey(t => t.Id);
        modelBuilder.Entity<TeacherComment>().HasKey(c => c.Id);
        modelBuilder.Entity<Article>().HasKey(a => a.Id);
        modelBuilder.Entity<WordOfTheDay>().HasKey(w => w.Id);
        modelBuilder.Entity<SkillProgress>().HasKey(s => s.Id);
        modelBuilder.Entity<ExamScore>().HasKey(e => e.Id);
        modelBuilder.Entity<Achievement>().HasKey(a => a.Id);
        modelBuilder.Entity<WeeklyGoal>().HasKey(g => g.Id);
        modelBuilder.Entity<ActivityLog>().HasKey(a => a.Id);
        modelBuilder.Entity<AiChatSession>().HasKey(s => s.Id);
        modelBuilder.Entity<AiChatMessage>().HasKey(m => m.Id);
        modelBuilder.Entity<OtpCode>().HasKey(o => o.Id);

        modelBuilder.Entity<Course>()
            .HasOne(c => c.Teacher)
            .WithMany()
            .HasForeignKey(c => c.TeacherId);

        modelBuilder.Entity<Session>()
            .HasOne(s => s.Course)
            .WithMany(c => c.Sessions)
            .HasForeignKey(s => s.CourseId);

        modelBuilder.Entity<TeacherComment>()
            .HasOne(c => c.Teacher)
            .WithMany()
            .HasForeignKey(c => c.TeacherId);

        modelBuilder.Entity<AiChatMessage>()
            .HasOne(m => m.Session)
            .WithMany(s => s.Messages)
            .HasForeignKey(m => m.SessionId);
    }
}
