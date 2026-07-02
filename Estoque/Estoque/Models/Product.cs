using Estoque.Enums;

namespace Estoque.Models
{
    public class Product
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public string Name { get; set; }

        public int Quantity { get; set; }

        public decimal Price { get; set; }

        public string Description { get; set; }

        public Guid CategoryId { get; set; }

        public Category Category { get; set; }

        public UnitMeasurement UnitMeasurement { get; set; }

        public Supplier Supplier { get; set; }

        public Guid SupplierId { get; set; }

    }
}
