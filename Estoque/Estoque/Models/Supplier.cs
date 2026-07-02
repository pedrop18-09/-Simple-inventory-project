namespace Estoque.Models
{
    public class Supplier
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public string Name { get; set; }

        public string Email { get; set; }

        public string Phone { get; set; }

        public string Location { get; set; }
        
        public ICollection<Product> Products { get; set; }
    }
}
