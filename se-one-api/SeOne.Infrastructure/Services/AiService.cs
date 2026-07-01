using Microsoft.EntityFrameworkCore;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;
using SeOne.Domain.Entities;
using SeOne.Infrastructure.Data;

namespace SeOne.Infrastructure.Services;

public class AiService : IAiService
{
    private readonly AppDbContext _db;

    public AiService(AppDbContext db) => _db = db;

    public Task<List<AiModeDto>> GetModesAsync(CancellationToken ct = default) =>
        Task.FromResult(new List<AiModeDto>
        {
            new("conversation", "مکالمه", "💬"),
            new("grammar", "گرامر", "📝"),
            new("vocabulary", "لغت", "📚"),
            new("writing", "نوشتار", "✍️"),
            new("pronunciation", "تلفظ", "🎙️"),
        });

    public Task<List<QuickPromptDto>> GetPromptsAsync(string? mode, CancellationToken ct = default)
    {
        var prompts = new List<QuickPromptDto>
        {
            new("1", "Let's practice ordering food at a restaurant", "conversation"),
            new("2", "Explain Present Perfect with examples", "grammar"),
            new("3", "What does 'procrastinate' mean?", "vocabulary"),
            new("4", "Check my essay introduction", "writing"),
            new("5", "How to pronounce 'through' and 'though'?", "pronunciation"),
            new("6", "Role-play a job interview", "conversation"),
        };

        if (!string.IsNullOrEmpty(mode))
            prompts = prompts.Where(p => p.Mode == mode).ToList();

        return Task.FromResult(prompts);
    }

    public async Task<List<AiSessionDto>> GetRecentSessionsAsync(Guid userId, CancellationToken ct = default)
    {
        var sessions = await _db.AiChatSessions
            .Include(s => s.Messages)
            .Where(s => s.UserId == userId)
            .OrderByDescending(s => s.CreatedAt)
            .Take(5)
            .ToListAsync(ct);

        return sessions.Select(s =>
        {
            var lastMsg = s.Messages.OrderByDescending(m => m.CreatedAt).FirstOrDefault();
            var preview = lastMsg?.Content ?? "";
            if (preview.Length > 50) preview = preview[..50] + "...";
            return new AiSessionDto(s.Id.ToString(), s.Title, s.Mode, preview, s.CreatedAt.ToLocalTime().ToString("d"));
        }).ToList();
    }

    public async Task<ChatResponse> ChatAsync(Guid userId, ChatRequest request, CancellationToken ct = default)
    {
        AiChatSession session;

        if (request.SessionId.HasValue)
        {
            session = await _db.AiChatSessions
                .Include(s => s.Messages)
                .FirstAsync(s => s.Id == request.SessionId.Value && s.UserId == userId, ct);
        }
        else
        {
            session = new AiChatSession
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                Title = request.Message[..Math.Min(40, request.Message.Length)],
                Mode = request.Mode,
                CreatedAt = DateTime.UtcNow,
            };
            _db.AiChatSessions.Add(session);
        }

        _db.AiChatMessages.Add(new AiChatMessage
        {
            Id = Guid.NewGuid(),
            SessionId = session.Id,
            Role = "user",
            Content = request.Message,
            CreatedAt = DateTime.UtcNow,
        });

        var responseText = GenerateResponse(request.Message, request.Mode);

        var aiMsg = new AiChatMessage
        {
            Id = Guid.NewGuid(),
            SessionId = session.Id,
            Role = "assistant",
            Content = responseText,
            CreatedAt = DateTime.UtcNow,
        };
        _db.AiChatMessages.Add(aiMsg);
        await _db.SaveChangesAsync(ct);

        return new ChatResponse(
            new ChatMessageDto(aiMsg.Id.ToString(), "assistant", aiMsg.Content, aiMsg.CreatedAt.ToLocalTime().ToString("HH:mm")),
            session.Id);
    }

    private static string GenerateResponse(string input, string mode)
    {
        var lower = input.ToLowerInvariant();

        return mode switch
        {
            "conversation" when lower.Contains("restaurant") or lower.Contains("food") =>
                "Great choice! Let's start:\n\n**Waiter:** Good evening! Welcome to Se One Café. Are you ready to order?\n\n**Your turn:** Try: \"Yes, I'd like the grilled chicken with a side salad, please.\"",
            "conversation" when lower.Contains("interview") =>
                "Let's do a job interview role-play!\n\n**Interviewer:** Tell me about yourself.\n\n**Your turn:** Start with: \"Thank you for having me. My name is...\"",
            "grammar" when lower.Contains("present perfect") =>
                "**Present Perfect** = have/has + past participle\n\n• *I have visited London.*\n• *She has just arrived.*",
            "vocabulary" when lower.Contains("procrastinate") =>
                "**Procrastinate** /prəˈkræstɪneɪt/\n\nMeaning: To delay doing something\nفارسی: به تأخیر انداختن",
            "writing" =>
                "Paste your text and I'll check grammar, structure, vocabulary, and coherence!",
            "pronunciation" when lower.Contains("through") or lower.Contains("though") =>
                "**Through** /θruː/ vs **Though** /ðoʊ/\n\nPractice: *\"I walked through the door, though I was tired.\"*",
            _ => "I'm here to help you improve your English! Feel free to ask me anything. 😊"
        };
    }
}
