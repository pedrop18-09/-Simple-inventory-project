using Estoque.Repositories.Interfaces;
using Estoque.Dtos.Product;
using Microsoft.EntityFrameworkCore;
using Estoque.Enums;
using Estoque.Models;
using Estoque.Services.Interfaces;

namespace Estoque.Services
{
    public class ProductService : IProductService
    {
        private readonly IProductRepository _productRepository;
        
        private readonly IAuditRepository _auditRepository;

        private readonly ICategoryRepository _categoryRepository;

        private readonly ISupplierRepository _supplierRepository;

        public ProductService(
            IProductRepository productRepository, 
            IAuditRepository auditRepository, 
            ICategoryRepository categoryRepository, 
            ISupplierRepository supplierRepository)
        {
            _productRepository = productRepository;
            _auditRepository = auditRepository;
            _categoryRepository = categoryRepository;
            _supplierRepository = supplierRepository;
        }

        public async Task<List<ProductResponseDto>> GetAll()
        {
            var products = await _productRepository.GetAll();
            return products.Select(p => new ProductResponseDto
            {
                Id = p.Id,
                Name = p.Name,
                Quantity = p.Quantity,
                Price = p.Price,
                Description = p.Description,
                UnitMeasurement = (int)p.UnitMeasurement,
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name ?? string.Empty,
                SupplierId = p.SupplierId,
                SupplierName = p.Supplier?.Name ?? string.Empty
            }).ToList();
        }

        public async Task<ProductResponseDto?> GetById(Guid id)
        {
            var product = await _productRepository.GetById(id);
            if (product == null)
            {
                return null;
            }
            return new ProductResponseDto
            {
                Id = product.Id,
                Name = product.Name,
                Quantity = product.Quantity,
                Price = product.Price,
                Description = product.Description,
                UnitMeasurement = (int)product.UnitMeasurement,
                CategoryId = product.CategoryId,
                CategoryName = product.Category?.Name ?? string.Empty,
                SupplierId = product.SupplierId,
                SupplierName = product.Supplier?.Name ?? string.Empty
            };
        }

        public async Task Create(ProductRequestDto dto)
        {
            var validation = await ValidateProduct(dto);

            var product = new Product
            {
                Name = dto.Name,
                Quantity = dto.Quantity,
                Price = dto.Price,
                Description = dto.Description,
                UnitMeasurement = dto.UnitMeasurement,
                CategoryId = dto.CategoryId.Value,
                SupplierId = dto.SupplierId.Value
            };

            await _productRepository.Create(product);

            await _auditRepository.Create(new Audit
            {
                Entity = "Product",
                EntityName = product.Name,
                Action = "criado",
                Description = "Produto criado com sucesso",
                Date = DateTime.Now
            });
        }

        public async Task Update(Guid id, ProductRequestDto dto)
        {
            var product = await _productRepository.GetById(id);
            if (product == null)
                throw new ArgumentException("Produto não encontrado");

            var validation = await ValidateProduct(dto, isUpdate: true);

            var changes = new List<string>();

            AddChange(changes, "Nome", product.Name, dto.Name);
            AddChange(changes, "Quantidade", product.Quantity, dto.Quantity);
            AddChange(changes, "Preço", product.Price, dto.Price);
            AddChange(changes, "Descrição", product.Description, dto.Description);
            AddChange(changes, "Unidade", product.UnitMeasurement, dto.UnitMeasurement);

            AddChange(
                changes,
                "Categoria",
                product.Category?.Name,
                validation.Category?.Name
            );

            AddChange(
                changes,
                "Fornecedor",
                product.Supplier?.Name,
                validation.Supplier?.Name
            );

            product.Name = dto.Name;
            product.Quantity = dto.Quantity;
            product.Price = dto.Price;
            product.Description = dto.Description;
            product.UnitMeasurement = dto.UnitMeasurement;
            product.CategoryId = dto.CategoryId.Value;
            product.SupplierId = dto.SupplierId.Value;

            await _productRepository.Update(product);


            await _auditRepository.Create(new Audit
            {
                Entity = "Product",
                EntityName = product.Name,
                Action = "alterado",
                Description = string.Join(" | ", changes),
                Date = DateTime.Now
            });
        }

        public async Task Delete(Guid id)
        {
            var product = await _productRepository.GetById(id);
            if (product == null)
                throw new ArgumentException("Produto não encontrado");

            await _productRepository.Delete(product);

            await _auditRepository.Create(new Audit
            {
                Entity = "Product",
                EntityName = product.Name,
                Action = "excluído",
                Description = "Produto excluído com sucesso",
                Date = DateTime.Now
            });
        }

        private async Task<ProductValidationResult> ValidateProduct(ProductRequestDto validateProductDto, bool isUpdate = false)
        {
            if (string.IsNullOrWhiteSpace(validateProductDto.Name))
                throw new ArgumentException("Nome é obrigatório");

            if (isUpdate && validateProductDto.Quantity < 0)
                throw new ArgumentException("Quantidade não pode ser negativa");

            if (!isUpdate && validateProductDto.Quantity <= 0)
                throw new ArgumentException("Quantidade não pode ser negativa ou igual a zero");

            if (validateProductDto.Price <= 0)
                throw new ArgumentException("Preço não pode ser negativo ou igual a zero");

            if (validateProductDto.CategoryId == null)
                throw new ArgumentException("Categoria é obrigatória");

            if (validateProductDto.SupplierId == null)
                throw new ArgumentException("Fornecedor é obrigatório");

            var category = await _categoryRepository.GetById(validateProductDto.CategoryId.Value);
            if (category == null)
                throw new ArgumentException("Categoria não encontrada");

            var supplier = await _supplierRepository.GetById(validateProductDto.SupplierId.Value);
            if (supplier == null)
                throw new ArgumentException("Fornecedor não encontrado");

            return new ProductValidationResult(category, supplier);
        }
        private void AddChange<T>(List<string> changes, string field, T oldValue, T newValue)
        {
            if (!Equals(oldValue, newValue))
            {
                changes.Add($"{field}: {oldValue} → {newValue}");
            }
        }
        private record ProductValidationResult(Category Category, Supplier Supplier);
    }
}
