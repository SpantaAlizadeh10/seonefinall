using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using SeOne.Application.Interfaces;
using SeOne.Infrastructure.Data;
using SeOne.Infrastructure.Services;

namespace SeOne.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, string connectionString)
    {
        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlite(connectionString));

        services.AddScoped<IAuthService, AuthService>();
        services.AddScoped<IClassService, ClassService>();
        services.AddScoped<ICatalogService, CatalogService>();
        services.AddScoped<IDashboardService, DashboardService>();
        services.AddScoped<IProgressService, ProgressService>();
        services.AddScoped<IAiService, AiService>();
        services.AddSingleton<ITokenService, TokenService>();

        return services;
    }
}
