using Estoque.Models;

namespace Estoque.Repositories.Interfaces
{
    public interface ISupplierRepository
    {
        Task<List<Supplier>> GetAll();

        Task<Supplier?> GetById(Guid id);

        Task Create(Supplier supplier);

        Task Update(Supplier supplier);

        Task Delete(Guid id);
    }
}
