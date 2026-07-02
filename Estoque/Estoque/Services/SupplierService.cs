using Estoque.Dtos.Product;
using Estoque.Dtos.Supplier;
using Estoque.Models;
using Estoque.Repositories;
using Estoque.Repositories.Interfaces;
using Estoque.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace Estoque.Services
{
    public class SupplierService : ISupplierService
    {
        private readonly ISupplierRepository _supplierRepository;
        
        private readonly IAuditRepository _auditRepository;

        public SupplierService(ISupplierRepository supplierRepository, IAuditRepository auditRepository)
        {
            _supplierRepository = supplierRepository;
            _auditRepository = auditRepository;
        }

        public async Task<List<SupplierResponseDto>> GetAll()
        {
            var suppliers = await _supplierRepository.GetAll();

            return suppliers.Select(s => new SupplierResponseDto
            {
                Id = s.Id,
                Name = s.Name,
                Email = s.Email,
                Phone = s.Phone,
                Location = s.Location
            }).ToList();
        }

        public async Task<SupplierResponseDto?> GetById(Guid id)
        {
            var supplier = await _supplierRepository.GetById(id);
            if (supplier == null)
            {
                return null;
            }
            return new SupplierResponseDto
            {
                Id = supplier.Id,
                Name = supplier.Name,
                Email = supplier.Email,
                Phone = supplier.Phone,
                Location = supplier.Location
            };
        }

        public async Task Create(SupplierRequestDto dto)
        {
            await ValidateSupplier(dto);

            var supplier = new Supplier
            {
                Name = dto.Name,
                Email = dto.Email,
                Phone = dto.Phone,
                Location = dto.Location
            };

            await _supplierRepository.Create(supplier);

            await _auditRepository.Create(new Audit
            {
                Entity = "Supplier",
                EntityName = supplier.Name,
                Action = "criado",
                Description = "Fornecedor criado com sucesso",
                Date = DateTime.Now
            });
        }

        public async Task Update(Guid id, SupplierRequestDto dto)
        {
            var supplier = await _supplierRepository.GetById(id);

            if (supplier == null)
                throw new ArgumentException("Fornecedor não encontrado");

            await ValidateSupplier(dto);

            var changes = new List<string>();

            AddChange(changes, "Nome", supplier.Name, dto.Name);
            AddChange(changes, "Email", supplier.Email, dto.Email);
            AddChange(changes, "Telefone", supplier.Phone, dto.Phone);
            AddChange(changes, "Localização", supplier.Location, dto.Location);

            supplier.Name = dto.Name;
            supplier.Email = dto.Email;
            supplier.Phone = dto.Phone;
            supplier.Location = dto.Location;

            await _supplierRepository.Update(supplier);

            await _auditRepository.Create(new Audit
            {
                Entity = "Supplier",
                EntityName = supplier.Name,
                Action = "alterado",
                Description = string.Join(" | ", changes),
                Date = DateTime.Now
            });
        }

        public async Task Delete(Guid id)
        {
            var supplier = await _supplierRepository.GetById(id);
            if (supplier == null)
                throw new ArgumentException("Fornecedor não encontrado");

            await _supplierRepository.Delete(id);

            await _auditRepository.Create(new Audit
            {
                Entity = "Supplier",
                EntityName = supplier.Name,
                Action = "excluído",
                Description = "Fornecedor excluído com sucesso",
                Date = DateTime.Now
            });
        }

        private async Task ValidateSupplier(SupplierRequestDto validateSupplierResquestDto)
        {
            if (string.IsNullOrWhiteSpace(validateSupplierResquestDto.Name))
            {
                throw new ArgumentException("Nome é obrigatório");
            }

            if (string.IsNullOrWhiteSpace(validateSupplierResquestDto.Email))
            {
                throw new ArgumentException("Email é obrigatório");
            }

            if (string.IsNullOrWhiteSpace(validateSupplierResquestDto.Phone))
            {
                throw new ArgumentException("Telefone é obrigatório");
            }

            if (string.IsNullOrWhiteSpace(validateSupplierResquestDto.Location))
            {
                throw new ArgumentException("Localização é obrigatória");
            }
        }
        private void AddChange<T>(List<string> changes, string field, T oldValue, T newValue)
        {
            if (!Equals(oldValue, newValue))
            {
                changes.Add($"{field}: {oldValue} → {newValue}");
            }
        }
    }
}
