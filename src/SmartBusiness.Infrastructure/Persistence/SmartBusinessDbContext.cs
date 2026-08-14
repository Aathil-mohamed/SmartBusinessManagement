using Microsoft.EntityFrameworkCore;
using SmartBusiness.Domain.Entities;

namespace SmartBusiness.Infrastructure.Persistence
{
    public class SmartBusinessDbContext : DbContext
    {
        public SmartBusinessDbContext(DbContextOptions<SmartBusinessDbContext> options) : base(options) { }

        public DbSet<User> Users => Set<User>();
        public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
        public DbSet<AuditLog> AuditLogs => Set<AuditLog>();
        public DbSet<Company> Companies => Set<Company>();
        public DbSet<Branch> Branches => Set<Branch>();
        public DbSet<Employee> Employees => Set<Employee>();
        public DbSet<Attendance> Attendances => Set<Attendance>();
        public DbSet<LeaveRequest> LeaveRequests => Set<LeaveRequest>();
        public DbSet<Customer> Customers => Set<Customer>();
        public DbSet<Lead> Leads => Set<Lead>();
        public DbSet<Product> Products => Set<Product>();
        public DbSet<Warehouse> Warehouses => Set<Warehouse>();
        public DbSet<Invoice> Invoices => Set<Invoice>();
        public DbSet<InvoiceItem> InvoiceItems => Set<InvoiceItem>();
        public DbSet<Expense> Expenses => Set<Expense>();
        public DbSet<DocumentRecord> Documents => Set<DocumentRecord>();
        public DbSet<AiChatMessage> AiChatMessages => Set<AiChatMessage>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.ApplyConfigurationsFromAssembly(typeof(SmartBusinessDbContext).Assembly);
        }
    }
}
