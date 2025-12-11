using System;
using System.Collections.Generic;

namespace ProyectoCrucigrama.Models.Entities;

public partial class Palabras
{
    public int Id { get; set; }

    public string Palabra { get; set; } = null!;

    public string Pista { get; set; } = null!;

    public string? Categoria { get; set; }

    public sbyte? Dificultad { get; set; }

    public DateTime? FechaCreacion { get; set; }
}
