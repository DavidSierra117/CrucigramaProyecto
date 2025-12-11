using Microsoft.EntityFrameworkCore;
using ProyectoCrucigrama.Models.Entities;

namespace ProyectoCrucigrama.Repositories
{
    public class Repository
    {
        private readonly CrucigramaProgContext _context;

        public Repository(CrucigramaProgContext context)
        {
            _context = context;
        }

        // Obtener todas las palabras
        public async Task<List<Palabras>> ObtenerPalabrasAsync()
        {
            return await _context.Palabras.ToListAsync();
        }

        // Agregar palabra
        public async Task InsertarPalabraAsync(Palabras p)
        {
            _context.Palabras.Add(p);
            await _context.SaveChangesAsync();
        }

        // Obtener palabra por ID
        public async Task<Palabras?> ObtenerPorIdAsync(int id)
        {
            return await _context.Palabras.FindAsync(id);
        }
    }
}
