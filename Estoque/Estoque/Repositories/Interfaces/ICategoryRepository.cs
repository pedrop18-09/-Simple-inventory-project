using Estoque.Models;

namespace Estoque.Repositories.Interfaces
{
    public interface ICategoryRepository
    {
        Task<List<Category>> GetAll();

        Task<Category?> GetById(Guid id);

        Task Create(Category category);

        Task Update(Category category);

        Task Delete(Guid id);
    }
}
