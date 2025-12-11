using Microsoft.EntityFrameworkCore;
using ProyectoCrucigrama.Models.Entities;
using ProyectoCrucigrama.Repositories;
using ProyectoCrucigrama.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

builder.Services.AddDbContext<CrucigramaProgContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        Microsoft.EntityFrameworkCore.ServerVersion.Parse("9.0.11-mysql")
    )
);

builder.Services.AddScoped<Repository>();
builder.Services.AddScoped<CrucigramaService>();
builder.Services.AddEndpointsApiExplorer();

var app = builder.Build();

app.UseDefaultFiles();
app.UseStaticFiles();
app.MapControllers();
app.Run();