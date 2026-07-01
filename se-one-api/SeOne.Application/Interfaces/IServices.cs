using SeOne.Application.DTOs;
using SeOne.Domain.Entities;

namespace SeOne.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResponse?> LoginAsync(LoginRequest request, CancellationToken ct = default);
    Task<bool> RequestOtpAsync(RequestOtpRequest request, CancellationToken ct = default);
    Task<AuthResponse?> VerifyOtpAsync(VerifyOtpRequest request, CancellationToken ct = default);
}

public interface IClassService
{
    Task<List<ClassDto>> GetClassesAsync(Guid userId, CancellationToken ct = default);
    Task<UpcomingSessionDto?> GetUpcomingSessionAsync(Guid userId, CancellationToken ct = default);
    Task<List<TeacherDto>> GetTeachersAsync(Guid userId, CancellationToken ct = default);
    Task<List<TaskDto>> GetTasksAsync(Guid userId, CancellationToken ct = default);
    Task<TeacherCommentDto?> GetLatestCommentAsync(Guid userId, CancellationToken ct = default);
}

public interface ICatalogService
{
    Task<List<ArticleDto>> GetArticlesAsync(string? category, CancellationToken ct = default);
    Task<ArticleDto?> GetFeaturedArticleAsync(CancellationToken ct = default);
    Task<ArticleDetailDto?> GetArticleByIdAsync(string id, CancellationToken ct = default);
    Task<List<ArticleDto>> GetOxfordNewsAsync(CancellationToken ct = default);
    Task<WordOfTheDayDto?> GetWordOfTheDayAsync(CancellationToken ct = default);
    Task<List<CategoryDto>> GetCategoriesAsync(CancellationToken ct = default);
}

public interface IDashboardService
{
    Task<DashboardDto?> GetDashboardAsync(Guid userId, CancellationToken ct = default);
}

public interface IProgressService
{
    Task<ProgressDto?> GetProgressAsync(Guid userId, CancellationToken ct = default);
}

public interface IAiService
{
    Task<List<AiModeDto>> GetModesAsync(CancellationToken ct = default);
    Task<List<QuickPromptDto>> GetPromptsAsync(string? mode, CancellationToken ct = default);
    Task<List<AiSessionDto>> GetRecentSessionsAsync(Guid userId, CancellationToken ct = default);
    Task<ChatResponse> ChatAsync(Guid userId, ChatRequest request, CancellationToken ct = default);
}

public interface ITokenService
{
    string GenerateToken(User user);
    Guid? GetUserIdFromToken(string token);
}
