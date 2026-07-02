using Estoque.Dtos.Audit;

namespace Estoque.Services.Interfaces
{
    public interface IAuditService
    {
        Task<List<AuditResponseDto>> GetAll();
    }
}
