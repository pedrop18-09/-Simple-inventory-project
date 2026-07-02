using Estoque.Enums;

namespace Estoque.Dtos.Product
{
    public class ProductRequestDto
    {
        public string Name { get; set; }

        public int Quantity { get; set; }

        public decimal Price { get; set; }

        public string Description { get; set; }

        public UnitMeasurement UnitMeasurement { get; set; }

        public Guid? CategoryId { get; set; }

        public Guid? SupplierId { get; set; }
    }
}
