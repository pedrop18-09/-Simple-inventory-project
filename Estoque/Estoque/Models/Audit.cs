namespace Estoque.Models
{
    public class Audit
    {
        public Guid Id { get; set; } = Guid.NewGuid();

        public string Entity { get; set; }

        public string EntityName { get; set; }

        public string Action { get; set; }

        public string? Description { get; set; }

        public DateTime Date { get; set; }
    }
}
