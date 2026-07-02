using Estoque.Dtos.Product;

namespace Estoque.Services.Interfaces
{
    public interface IProductService
    {
        Task<List<ProductResponseDto>> GetAll();

        Task<ProductResponseDto?> GetById(Guid id);

        Task Create(ProductRequestDto dto);

        Task Update(Guid id, ProductRequestDto dto);

        Task Delete(Guid id);
    }
}