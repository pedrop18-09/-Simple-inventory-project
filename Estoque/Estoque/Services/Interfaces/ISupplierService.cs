using Estoque.Dtos.Product;
using Estoque.Dtos.Supplier;

namespace Estoque.Services.Interfaces
{
    public interface ISupplierService
    {
        Task<List<SupplierResponseDto>> GetAll();

        Task<SupplierResponseDto?> GetById(Guid id);

        Task Create(SupplierRequestDto dto);

        Task Update(Guid id, SupplierRequestDto dto);

        Task Delete(Guid id);
    }
}
