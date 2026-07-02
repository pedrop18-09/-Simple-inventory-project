using Estoque.Models;

namespace Estoque.Repositories.Interfaces
{
    public interface IProductRepository
    {
        Task<List<Product>> GetAll();
        
        Task<Product?> GetById(Guid id);

        Task Create(Product product); 

        Task Update(Product product);

        Task Delete(Product product);
    }
}
