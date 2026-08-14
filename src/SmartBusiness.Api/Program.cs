using Microsoft.EntityFrameworkCore;
using SmartBusiness.Infrastructure.Persistence;
using SmartBusiness.Infrastructure.Services;

var builder = WebApplication.CreateBuilder(args);

// Add Services to DI container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure PostgreSQL DbContext
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? "Host=localhost;Database=SmartBusinessManagementDB;Username=postgres;Password=postgres";
builder.Services.AddDbContext<SmartBusinessDbContext>(options =>
    options.UseNpgsql(connectionString));

// Register Services
builder.Services.AddHttpClient<IOllamaAiService, OllamaAiService>();
builder.Services.AddScoped<IAuthService, AuthService>();

// Configure CORS for Frontend UI
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

// Automatically apply migrations & seed database on startup
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<SmartBusinessDbContext>();
    try
    {
        await DbInitializer.InitializeAsync(context);
        Console.WriteLine("[Database]: Migration and Seeding Completed Successfully.");
    }
    catch (Exception ex)
    {
        Console.WriteLine($"[Database Initialization Note]: {ex.Message}");
    }
}

// Configure HTTP Pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");
app.UseAuthorization();
app.MapControllers();

app.Run();
