using Estoque.Enums;

namespace Estoque.Dtos.Product
{
    public class ProductResponseDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; }

        public int Quantity { get; set; }

        public decimal Price { get; set; }

        public string Description { get; set; }

        public int UnitMeasurement { get; set; }

        public Guid CategoryId { get; set; }

        public string CategoryName { get; set; }

        public Guid SupplierId { get; set; }

        public string SupplierName { get; set; }
    }
}
