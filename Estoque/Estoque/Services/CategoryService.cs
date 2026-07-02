using Estoque.Dtos.Category;
using Estoque.Models;
using Estoque.Repositories.Interfaces;
using Estoque.Services.Interfaces;

namespace Estoque.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly ICategoryRepository _categoryRepository;

        public CategoryService(ICategoryRepository categoryRepository)
        {
            _categoryRepository = categoryRepository;
        }

        public async Task<List<CategoryResponseDto>> GetAll()
        {
            var categories = await _categoryRepository.GetAll();

            return categories.Select(c => new CategoryResponseDto
            {
                Id = c.Id,
                Name = c.Name,
            }).ToList();
        }
        
        public async Task<CategoryResponseDto?> GetById(Guid id)
        {
            var category = await _categoryRepository.GetById(id);
            if (category == null)
            {
                return null;
            }
            return new CategoryResponseDto
            {
                Id = category.Id,
                Name = category.Name,
            };
        }

        public async Task<CategoryResponseDto> Create(CategoryRequestDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                throw new ArgumentException("Nome é obrigatório");

            var category = new Category { Name = dto.Name };
            await _categoryRepository.Create(category);

            return new CategoryResponseDto
            {
                Id = category.Id,
                Name = category.Name
            };
        }

        public async Task Update(Guid id, CategoryRequestDto category)
        {
            var existingCategory = await _categoryRepository.GetById(id);

            if (existingCategory == null)
            {
                throw new KeyNotFoundException("Categoria não encontrada");
            }

            if (string.IsNullOrWhiteSpace(category.Name))
            {
                throw new ArgumentException("Nome é obrigatório");
            }

            existingCategory.Name = category.Name;
            await _categoryRepository.Update(existingCategory);
        }

        public async Task Delete(Guid id)
        {
            var existingCategory = await _categoryRepository.GetById(id);
            if (existingCategory == null)
            {
                throw new KeyNotFoundException("Categoria não encontrada");
            }

            await _categoryRepository.Delete(id);
        }
    }
}
