using Microsoft.AspNetCore.Mvc;
using Estoque.Services.Interfaces;
using Estoque.Dtos.Product;

namespace Estoque.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductController : ControllerBase
    {
        private readonly IProductService _productService;

        public ProductController(IProductService productService)
        {
            _productService = productService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {

            try
            {
                var products = await _productService.GetAll();
                return Ok(products);
            }
            catch
            {
                return BadRequest("Um erro ocorreu ao recuperar os produtos.");
            }
        }

        [HttpGet("{id}")]

        public async Task<IActionResult> GetById(Guid id)
        {
            try
            {
                var product = await _productService.GetById(id);
                if (product == null)
                {
                    return NotFound();
                }
                return Ok(product);
            }
            catch
            {
                return BadRequest("Um erro ocorreu ao recuperar o produto.");
            }
        }

        [HttpPost]

        public async Task<IActionResult> Create([FromBody] ProductRequestDto productRequest)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                await _productService.Create(productRequest);

                return Created();
            }
            catch (Exception ex)
            {
                return BadRequest(new
                {
                    message = ex.Message,
                    stackTrace = ex.StackTrace
                });
            }
        }

        [HttpPut("{id}")]

        public async Task<IActionResult> Update(Guid id, [FromBody] ProductRequestDto productRequest)
        {
            try
            {
                await _productService.Update(id, productRequest);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]

        public async Task<IActionResult> Delete(Guid id)
        {
            try
            {
                await _productService.Delete(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest($"Um erro ocorreu ao excluir o produto: {ex.Message}");
            }
        }
    }
}
