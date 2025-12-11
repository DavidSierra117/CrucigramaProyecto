namespace ProyectoCrucigrama.Models.DTOs
{
    public class CrucigramaDTO
    {
        public List<PalabraDTO> Palabras { get; set; } = new();
    }
    public class PalabraDTO
    {
        public string Texto { get; set; } = null!;
        public string Pista { get; set; } = null!;
    }
}
