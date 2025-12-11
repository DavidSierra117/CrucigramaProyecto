using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using Pomelo.EntityFrameworkCore.MySql.Scaffolding.Internal;

namespace ProyectoCrucigrama.Models.Entities;

public partial class CrucigramaProgContext : DbContext
{
    public CrucigramaProgContext()
    {
    }

    public CrucigramaProgContext(DbContextOptions<CrucigramaProgContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Palabras> Palabras { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseMySql("server=localhost;port=3306;database=crucigrama_prog;user=root;password=root", Microsoft.EntityFrameworkCore.ServerVersion.Parse("8.0.36-mysql"));

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder
            .UseCollation("utf8mb4_general_ci")
            .HasCharSet("utf8mb4");

        modelBuilder.Entity<Palabras>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PRIMARY");

            entity.ToTable("palabras");

            entity.Property(e => e.Id).HasColumnName("id");
            entity.Property(e => e.Categoria)
                .HasMaxLength(100)
                .HasDefaultValueSql("'Programacion'")
                .HasColumnName("categoria");
            entity.Property(e => e.Dificultad)
                .HasDefaultValueSql("'1'")
                .HasColumnName("dificultad");
            entity.Property(e => e.FechaCreacion)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("timestamp")
                .HasColumnName("fecha_creacion");
            entity.Property(e => e.Palabra)
                .HasMaxLength(100)
                .HasColumnName("palabra");
            entity.Property(e => e.Pista)
                .HasMaxLength(255)
                .HasColumnName("pista");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
