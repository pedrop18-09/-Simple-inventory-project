namespace Estoque.Dtos.Audit
{
    public class AuditResponseDto
    {
        public Guid Id { get; set; }
        public string Entity { get; set; }
        public string EntityName { get; set; }
        public string Action { get; set; }

        public string Description { get; set; }
        public DateTime Date { get; set; }
    }
}
