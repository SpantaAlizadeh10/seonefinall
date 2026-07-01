using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;

namespace SeOne.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;

    public AuthController(IAuthService auth) => _auth = auth;

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login([FromBody] LoginRequest request, CancellationToken ct)
    {
        var result = await _auth.LoginAsync(request, ct);
        return result is null ? Unauthorized(new { message = "ایمیل/شماره یا رمز اشتباه است" }) : Ok(result);
    }

    [HttpPost("request-otp")]
    public async Task<IActionResult> RequestOtp([FromBody] RequestOtpRequest request, CancellationToken ct)
    {
        await _auth.RequestOtpAsync(request, ct);
        return Ok(new { message = "کد تأیید ارسال شد" });
    }

    [HttpPost("verify-otp")]
    public async Task<ActionResult<AuthResponse>> VerifyOtp([FromBody] VerifyOtpRequest request, CancellationToken ct)
    {
        var result = await _auth.VerifyOtpAsync(request, ct);
        return result is null ? BadRequest(new { message = "کد نامعتبر یا منقضی شده" }) : Ok(result);
    }
}

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ClassesController : ControllerBase
{
    private readonly IClassService _classes;

    public ClassesController(IClassService classes) => _classes = classes;

    private Guid UserId => Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public async Task<ActionResult<List<ClassDto>>> GetAll(CancellationToken ct) =>
        Ok(await _classes.GetClassesAsync(UserId, ct));

    [HttpGet("upcoming")]
    public async Task<ActionResult<UpcomingSessionDto>> GetUpcoming(CancellationToken ct)
    {
        var session = await _classes.GetUpcomingSessionAsync(UserId, ct);
        return session is null ? NotFound() : Ok(session);
    }

    [HttpGet("tasks")]
    public async Task<ActionResult<List<TaskDto>>> GetTasks(CancellationToken ct) =>
        Ok(await _classes.GetTasksAsync(UserId, ct));

    [HttpGet("comments/latest")]
    public async Task<ActionResult<TeacherCommentDto>> GetLatestComment(CancellationToken ct)
    {
        var comment = await _classes.GetLatestCommentAsync(UserId, ct);
        return comment is null ? NotFound() : Ok(comment);
    }
}

[ApiController]
[Route("api/teachers")]
[Authorize]
public class TeachersController : ControllerBase
{
    private readonly IClassService _classes;

    public TeachersController(IClassService classes) => _classes = classes;

    [HttpGet]
    public async Task<ActionResult<List<TeacherDto>>> GetAll(CancellationToken ct)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        return Ok(await _classes.GetTeachersAsync(userId, ct));
    }
}

[ApiController]
[Route("api/[controller]")]
public class CatalogController : ControllerBase
{
    private readonly ICatalogService _catalog;

    public CatalogController(ICatalogService catalog) => _catalog = catalog;

    [HttpGet("articles")]
    public async Task<ActionResult<List<ArticleDto>>> GetArticles([FromQuery] string? category, CancellationToken ct) =>
        Ok(await _catalog.GetArticlesAsync(category, ct));

    [HttpGet("articles/featured")]
    public async Task<ActionResult<ArticleDto>> GetFeatured(CancellationToken ct)
    {
        var article = await _catalog.GetFeaturedArticleAsync(ct);
        return article is null ? NotFound() : Ok(article);
    }

    [HttpGet("articles/{id}")]
    public async Task<ActionResult<ArticleDetailDto>> GetArticle(string id, CancellationToken ct)
    {
        var article = await _catalog.GetArticleByIdAsync(id, ct);
        return article is null ? NotFound() : Ok(article);
    }

    [HttpGet("oxford")]
    public async Task<ActionResult<List<ArticleDto>>> GetOxfordNews(CancellationToken ct) =>
        Ok(await _catalog.GetOxfordNewsAsync(ct));

    [HttpGet("word-of-the-day")]
    public async Task<ActionResult<WordOfTheDayDto>> GetWordOfTheDay(CancellationToken ct)
    {
        var word = await _catalog.GetWordOfTheDayAsync(ct);
        return word is null ? NotFound() : Ok(word);
    }

    [HttpGet("categories")]
    public async Task<ActionResult<List<CategoryDto>>> GetCategories(CancellationToken ct) =>
        Ok(await _catalog.GetCategoriesAsync(ct));
}

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboard;

    public DashboardController(IDashboardService dashboard) => _dashboard = dashboard;

    [HttpGet]
    public async Task<ActionResult<DashboardDto>> Get(CancellationToken ct)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var data = await _dashboard.GetDashboardAsync(userId, ct);
        return data is null ? NotFound() : Ok(data);
    }
}

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class ProgressController : ControllerBase
{
    private readonly IProgressService _progress;

    public ProgressController(IProgressService progress) => _progress = progress;

    [HttpGet]
    public async Task<ActionResult<ProgressDto>> Get(CancellationToken ct)
    {
        var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var data = await _progress.GetProgressAsync(userId, ct);
        return data is null ? NotFound() : Ok(data);
    }
}

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AiController : ControllerBase
{
    private readonly IAiService _ai;

    public AiController(IAiService ai) => _ai = ai;

    private Guid UserId => Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet("modes")]
    public async Task<ActionResult<List<AiModeDto>>> GetModes(CancellationToken ct) =>
        Ok(await _ai.GetModesAsync(ct));

    [HttpGet("prompts")]
    public async Task<ActionResult<List<QuickPromptDto>>> GetPrompts([FromQuery] string? mode, CancellationToken ct) =>
        Ok(await _ai.GetPromptsAsync(mode, ct));

    [HttpGet("sessions")]
    public async Task<ActionResult<List<AiSessionDto>>> GetSessions(CancellationToken ct) =>
        Ok(await _ai.GetRecentSessionsAsync(UserId, ct));

    [HttpPost("chat")]
    public async Task<ActionResult<ChatResponse>> Chat([FromBody] ChatRequest request, CancellationToken ct) =>
        Ok(await _ai.ChatAsync(UserId, request, ct));
}

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { status = "ok", service = "Se One Academy API", version = "1.0" });
}
