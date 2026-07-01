namespace SeOne.Application.DTOs;

// ── Auth ──
public record LoginRequest(string Identifier, string Password);
public record RequestOtpRequest(string Identifier);
public record VerifyOtpRequest(string Identifier, string Code);
public record AuthResponse(string Token, UserDto User);

public record UserDto(
    Guid Id,
    string Name,
    string Email,
    string Grade,
    string Avatar,
    int Streak,
    string CurrentLevel
);

// ── Classes ──
public record ClassDto(
    string Id,
    string Title,
    string Teacher,
    string TeacherAvatar,
    string Color,
    int Progress,
    int TotalSessions,
    int CompletedSessions,
    NextSessionDto? NextSession,
    string Status
);

public record NextSessionDto(string Date, string Time, string Topic, bool IsToday);

public record UpcomingSessionDto(
    string ClassId,
    string ClassTitle,
    string Teacher,
    string Date,
    string Time,
    string Topic,
    string StartsIn,
    string RoomLink
);

public record TeacherDto(
    string Id,
    string Name,
    string NameEn,
    string Avatar,
    string Specialty,
    int TotalSessions,
    double Rating,
    string LastClass,
    string Status
);

public record TaskDto(string Id, string Title, string ClassTitle, string DueDate, bool Urgent);

public record TeacherCommentDto(
    string Teacher,
    string TeacherAvatar,
    string ClassTitle,
    string Message,
    string Date,
    string Type
);

// ── Home / Catalog ──
public record ArticleDto(
    string Id,
    string Title,
    string Excerpt,
    string Category,
    string CategoryLabel,
    string Author,
    string Date,
    string ReadTime,
    bool Featured,
    bool Oxford,
    string? Tag,
    string Color
);

public record ArticleDetailDto(
    string Id,
    string Title,
    string Content,
    string Category,
    string CategoryLabel,
    string Author,
    string Date,
    string ReadTime,
    string? Tag,
    string Color
);

public record WordOfTheDayDto(string Word, string Phonetic, string Meaning, string Example);

public record CategoryDto(string Key, string Label);

// ── Dashboard ──
public record DashboardDto(
    UserDto User,
    OverallProgressDto OverallProgress,
    List<StatDto> Stats,
    List<TodayEventDto> TodayEvents,
    List<WeeklyStudyDto> WeeklyStudy,
    List<ActivityDto> RecentActivity,
    List<SkillSummaryDto> Skills
);

public record OverallProgressDto(int Percent, string Label, int SessionsDone, int SessionsTotal);
public record StatDto(string Label, string Value, string? Unit, TrendDto? Trend, string Icon);
public record TrendDto(string Direction, string Text);
public record TodayEventDto(string Id, string Time, string Title, string Subtitle, string Type, string Color, bool IsNow);
public record WeeklyStudyDto(string Day, double Hours);
public record ActivityDto(string Id, string Text, string Time, string Icon);
public record SkillSummaryDto(string Name, int Progress, string Color);

// ── Progress ──
public record ProgressDto(
    LevelDto CurrentLevel,
    List<CefrLevelDto> CefrLevels,
    List<SkillDetailDto> Skills,
    List<MonthlyDataDto> MonthlyProgress,
    List<ExamScoreDto> ExamScores,
    List<AchievementDto> Achievements,
    List<WeeklyGoalDto> WeeklyGoals
);

public record LevelDto(string Level, string Label, string LabelFa, int ProgressToNext, string NextLevel, int WordsLearned, int TotalHours, int Streak);
public record CefrLevelDto(string Key, string Label, string LabelFa, string Status);
public record SkillDetailDto(string Name, string NameEn, int Progress, string Color, int Sessions, string LastPractice, int Trend);
public record MonthlyDataDto(string Month, double Hours, int Vocabulary);
public record ExamScoreDto(string Id, string Title, string Date, double Score, double MaxScore, string Type);
public record AchievementDto(string Id, string Title, string Description, string Icon, bool Unlocked, string? Date);
public record WeeklyGoalDto(string Id, string Label, double Current, double Target, string Unit);

// ── AI ──
public record AiModeDto(string Key, string Label, string Icon);
public record QuickPromptDto(string Id, string Text, string Mode);
public record AiSessionDto(string Id, string Title, string Mode, string Preview, string Date);
public record ChatRequest(string Message, string Mode, Guid? SessionId);
public record ChatMessageDto(string Id, string Role, string Content, string? Time);
public record ChatResponse(ChatMessageDto Message, Guid SessionId);
