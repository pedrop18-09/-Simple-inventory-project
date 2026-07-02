using Estoque.Data;
using Estoque.Models;
using Estoque.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Estoque.Repositories
{
    public class AuditRepository : IAuditRepository
    {
        private readonly AppDbContext _context;

        public AuditRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Audit>> GetAll()
        {
            return await _context.Audits
                .OrderByDescending(a => a.Date)
                .ToListAsync();
        }

        public async Task Create(Audit audit)
        {
            await _context.Audits.AddAsync(audit);
            await _context.SaveChangesAsync();
        }

    }
}
