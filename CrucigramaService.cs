using ProyectoCrucigrama.Models.DTOs;
using ProyectoCrucigrama.Repositories;

namespace ProyectoCrucigrama.Services
{
    public class CrucigramaService
    {
        private readonly Repository _repo;

        public CrucigramaService(Repository repo)
        {
            _repo = repo;
        }

        // Generar crucigrama con palabras aleatorias
        public async Task<CrucigramaDTO> GenerarCrucigramaAsync()
        {
            var palabras = await _repo.ObtenerPalabrasAsync();

            var random = new Random();

            var seleccionadas = palabras
                .OrderBy(x => random.Next())
                .Take(8)
                .ToList();

            return new CrucigramaDTO
            {
                Palabras = seleccionadas.Select(p => new PalabraDTO
                {
                    Texto = p.Palabra,
                    Pista = p.Pista
                }).ToList()
            };
        }

        // Registrar palabra nueva
        public async Task<bool> AgregarPalabraAsync(PalabraDTO dto)
        {
            try
            {
                var nueva = new Models.Entities.Palabras
                {
                    Palabra = dto.Texto,
                    Pista = dto.Pista
                };

                await _repo.InsertarPalabraAsync(nueva);
                return true;
            }
            catch
            {
                return false;
            }
        }
    }
}
