using Estoque.Models;

namespace Estoque.Repositories.Interfaces
{
    public interface IAuditRepository
    {
        Task<List<Audit>> GetAll();

        Task Create(Audit audit);
    }
}
