using Estoque.Dtos.Audit;
using Estoque.Repositories.Interfaces;
using Estoque.Services.Interfaces;

namespace Estoque.Services
{
    public class AuditService : IAuditService
    {
        private readonly IAuditRepository _auditRepository;

        public AuditService(IAuditRepository auditRepository)
        {
            _auditRepository = auditRepository;
        }

        public async Task<List<AuditResponseDto>> GetAll()
        {
            var audits = await _auditRepository.GetAll();

            return audits.Select(a => new AuditResponseDto
            {
                Id = a.Id,
                Entity = a.Entity,
                EntityName = a.EntityName,
                Action = a.Action,
                Description = a.Description,
                Date = a.Date
            }).ToList();
        }
    }
}
