using Estoque.Dtos.Supplier;
using Estoque.Services.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace Estoque.Controllers
{
    [ApiController]
    [Route("api/[controller]")]

    public class SupplierController : ControllerBase
    {
        private readonly ISupplierService _supplierService;

        public SupplierController(ISupplierService supplierService)
        {
            _supplierService = supplierService;
        }

        [HttpGet]

        public async Task<IActionResult> GetAll()
        {
            try
            {
                var suppliers = await _supplierService.GetAll();
                return Ok(suppliers);
            }
            catch
            {
                return BadRequest("Um erro ocorreu ao buscar os fornecedores.");
            }
        }

        [HttpGet("{id}")]

        public async Task<IActionResult> GetById(Guid id)
        {
            try
            {
                var supplier = await _supplierService.GetById(id);
                if (supplier == null)
                {
                    return NotFound();
                }
                return Ok(supplier);
            }
            catch
            {
                return BadRequest("Um erro ocorreu ao buscar o fornecedor.");
            }
        }

        [HttpPost]

        public async Task<IActionResult> Create([FromBody] SupplierRequestDto supplier)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
  
            try
            {
                await _supplierService.Create(supplier);
                return Created();
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut("{id}")]

        public async Task<IActionResult> Update(Guid id, [FromBody] SupplierRequestDto supplier)
        {
            try
            {
                await _supplierService.Update(id, supplier);
                return NoContent();
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]

        public async Task<IActionResult> Delete(Guid id)
        {
            try
            {
                await _supplierService.Delete(id);
                return NoContent();
            }
            catch(Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
