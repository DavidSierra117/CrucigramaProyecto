using Microsoft.AspNetCore.Mvc;
using ProyectoCrucigrama.Services;

namespace ProyectoCrucigrama.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CrucigramaController : Controller
    {
        private readonly CrucigramaService _service;

        public CrucigramaController(CrucigramaService service)
        {
            _service = service;
        }

        [HttpGet("generar")]
        public async Task<IActionResult> Generar()
        {
            var data = await _service.GenerarCrucigramaAsync();
            return Ok(data);
        }
    }
}
