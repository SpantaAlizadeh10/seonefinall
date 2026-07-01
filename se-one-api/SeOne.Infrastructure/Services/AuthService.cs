using Microsoft.EntityFrameworkCore;
using SeOne.Application.DTOs;
using SeOne.Application.Interfaces;
using SeOne.Domain.Entities;
using SeOne.Infrastructure.Data;

namespace SeOne.Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly AppDbContext _db;
    private readonly ITokenService _tokens;

    public AuthService(AppDbContext db, ITokenService tokens)
    {
        _db = db;
        _tokens = tokens;
    }

    public async Task<AuthResponse?> LoginAsync(LoginRequest request, CancellationToken ct = default)
    {
        var user = await _db.Users.FirstOrDefaultAsync(
            u => u.Email == request.Identifier || u.Phone == request.Identifier, ct);

        if (user is null || user.PasswordHash != DbSeeder.HashPassword(request.Password))
            return null;

        return new AuthResponse(_tokens.GenerateToken(user), MapUser(user));
    }

    public async Task<bool> RequestOtpAsync(RequestOtpRequest request, CancellationToken ct = default)
    {
        var code = Random.Shared.Next(1000, 9999).ToString();
        _db.OtpCodes.Add(new OtpCode
        {
            Id = Guid.NewGuid(),
            Identifier = request.Identifier,
            Code = code,
            ExpiresAt = DateTime.UtcNow.AddMinutes(5),
        });
        await _db.SaveChangesAsync(ct);
        // In production: send SMS/email. For demo, code is logged.
        Console.WriteLine($"[OTP] {request.Identifier} => {code}");
        return true;
    }

    public async Task<AuthResponse?> VerifyOtpAsync(VerifyOtpRequest request, CancellationToken ct = default)
    {
        var otp = await _db.OtpCodes
            .Where(o => o.Identifier == request.Identifier && !o.IsUsed && o.ExpiresAt > DateTime.UtcNow)
            .OrderByDescending(o => o.ExpiresAt)
            .FirstOrDefaultAsync(ct);

        if (otp is null || otp.Code != request.Code) return null;

        otp.IsUsed = true;

        var user = await _db.Users.FirstOrDefaultAsync(
            u => u.Email == request.Identifier || u.Phone == request.Identifier, ct);

        if (user is null)
        {
            user = new User
            {
                Id = Guid.NewGuid(),
                Name = "کاربر جدید",
                Email = request.Identifier.Contains('@') ? request.Identifier : "",
                Phone = request.Identifier.Contains('@') ? null : request.Identifier,
                Grade = "سطح A1 — Beginner",
                Avatar = "ک",
                CurrentLevel = "A1",
            };
            _db.Users.Add(user);
        }

        await _db.SaveChangesAsync(ct);
        return new AuthResponse(_tokens.GenerateToken(user), MapUser(user));
    }

    private static UserDto MapUser(User u) =>
        new(u.Id, u.Name, u.Email, u.Grade, u.Avatar, u.Streak, u.CurrentLevel);
}
