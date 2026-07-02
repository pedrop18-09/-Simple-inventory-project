using Estoque.Dtos.Category;
using Estoque.Dtos.Product;

namespace Estoque.Services.Interfaces
{
    public interface ICategoryService
    {
        Task<List<CategoryResponseDto>> GetAll();

        Task<CategoryResponseDto?> GetById(Guid id);

        Task<CategoryResponseDto> Create(CategoryRequestDto dto);

        Task Update(Guid id, CategoryRequestDto dto);

        Task Delete(Guid id);
    }
}
