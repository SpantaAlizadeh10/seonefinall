using Microsoft.EntityFrameworkCore;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;
using SeOne.Infrastructure.Data;

namespace SeOne.Infrastructure.Services;

public class CatalogService : ICatalogService
{
    private readonly AppDbContext _db;

    public CatalogService(AppDbContext db) => _db = db;

    public async Task<List<ArticleDto>> GetArticlesAsync(string? category, CancellationToken ct = default)
    {
        var query = _db.Articles.AsQueryable();
        if (!string.IsNullOrEmpty(category) && category != "all")
            query = query.Where(a => a.Category == category);

        return await query.OrderByDescending(a => a.PublishedAt)
            .Select(a => MapArticle(a))
            .ToListAsync(ct);
    }

    public async Task<ArticleDto?> GetFeaturedArticleAsync(CancellationToken ct = default)
    {
        var article = await _db.Articles.FirstOrDefaultAsync(a => a.Featured, ct);
        return article is null ? null : MapArticle(article);
    }

    public async Task<ArticleDetailDto?> GetArticleByIdAsync(string id, CancellationToken ct = default)
    {
        var article = await _db.Articles.FindAsync([id], ct);
        if (article is null) return null;

        return new ArticleDetailDto(
            article.Id, article.Title, article.Content,
            article.Category, article.CategoryLabel, article.Author,
            article.PublishedAt.ToLocalTime().ToString("d"),
            $"{article.ReadTimeMinutes} دقیقه",
            article.Tag, article.Color);
    }

    public async Task<List<ArticleDto>> GetOxfordNewsAsync(CancellationToken ct = default)
    {
        return await _db.Articles.Where(a => a.IsOxford)
            .OrderByDescending(a => a.PublishedAt)
            .Select(a => MapArticle(a))
            .ToListAsync(ct);
    }

    public async Task<WordOfTheDayDto?> GetWordOfTheDayAsync(CancellationToken ct = default)
    {
        var word = await _db.WordsOfTheDay
            .OrderByDescending(w => w.Date)
            .FirstOrDefaultAsync(ct);

        return word is null ? null : new WordOfTheDayDto(word.Word, word.Phonetic, word.Meaning, word.Example);
    }

    public Task<List<CategoryDto>> GetCategoriesAsync(CancellationToken ct = default) =>
        Task.FromResult(new List<CategoryDto>
        {
            new("all", "همه"),
            new("articles", "مقالات"),
            new("oxford", "اخبار Oxford"),
            new("tips", "نکات آموزشی"),
            new("culture", "فرهنگ و لغت"),
        });

    private static ArticleDto MapArticle(Domain.Entities.Article a) =>
        new(a.Id, a.Title, a.Excerpt, a.Category, a.CategoryLabel, a.Author,
            a.PublishedAt.ToLocalTime().ToString("d"),
            $"{a.ReadTimeMinutes} دقیقه",
            a.Featured, a.IsOxford, a.Tag, a.Color);
}
