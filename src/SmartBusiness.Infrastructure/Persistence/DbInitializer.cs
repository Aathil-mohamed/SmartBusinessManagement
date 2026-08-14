using Microsoft.EntityFrameworkCore;
using SmartBusiness.Domain.Entities;
using SmartBusiness.Infrastructure.Persistence;

namespace SmartBusiness.Infrastructure.Persistence
{
    public static class DbInitializer
    {
        public static async Task InitializeAsync(SmartBusinessDbContext context)
        {
            // Ensure Database tables are created
            await context.Database.EnsureCreatedAsync();

            // Seed default users if none exist
            if (!await context.Users.AnyAsync())
            {
                var adminUser = new User
                {
                    Username = "admin",
                    Email = "admin@smartbusiness.lk",
                    FullName = "System Administrator",
                    Role = "Admin",
                    PasswordHash = Convert.ToBase64String(System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes("Admin@123456")))
                };

                var managerUser = new User
                {
                    Username = "manager",
                    Email = "manager@smartbusiness.lk",
                    FullName = "Operations Manager",
                    Role = "Manager",
                    PasswordHash = Convert.ToBase64String(System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes("Manager@123456")))
                };

                var accountantUser = new User
                {
                    Username = "accountant",
                    Email = "accountant@smartbusiness.lk",
                    FullName = "Chief Accountant",
                    Role = "Accountant",
                    PasswordHash = Convert.ToBase64String(System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes("Accountant@123456")))
                };

                var employeeUser = new User
                {
                    Username = "kasun",
                    Email = "kasun.p@lankaenterprise.lk",
                    FullName = "Kasun Perera",
                    Role = "Employee",
                    PasswordHash = Convert.ToBase64String(System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes("Employee@123456")))
                };

                context.Users.AddRange(new[] { adminUser, managerUser, accountantUser, employeeUser });

                // Seed sample Sri Lankan company
                var company = new Company
                {
                    Name = "Lanka Enterprise Holdings (Pvt) Ltd",
                    RegistrationNumber = "PV-00294812",
                    VatNumber = "VAT-119283471-7000",
                    TaxId = "TIN-9948201",
                    Email = "contact@lankaenterprise.lk",
                    Phone = "+94 11 234 5678",
                    Address = "45 Galle Road, Colombo 03",
                    Currency = "LKR",
                    VatRatePercent = 18.00m
                };
                context.Companies.Add(company);

                // Seed sample Sri Lankan hardware & tech products
                var p1 = new Product { SKU = "SKU-LK-1001", Name = "Enterprise Server Rack Unit", Description = "High-availability cloud rack server node", Category = "Hardware", UnitPriceLkr = 380000.00m, CostPriceLkr = 290000.00m, QuantityInStock = 24, ReorderLevel = 5, Barcode = "793821039" };
                var p2 = new Product { SKU = "SKU-LK-1002", Name = "Smart POS Touch Terminal", Description = "Dual-display terminal for retail counters", Category = "Hardware", UnitPriceLkr = 145000.00m, CostPriceLkr = 95000.00m, QuantityInStock = 12, ReorderLevel = 8, Barcode = "793821040" };
                var p3 = new Product { SKU = "SKU-LK-1003", Name = "Thermal Barcode Printer (USB/LAN)", Description = "High speed thermal label printer", Category = "Peripherals", UnitPriceLkr = 48500.00m, CostPriceLkr = 32000.00m, QuantityInStock = 4, ReorderLevel = 10, Barcode = "793821041" };
                var p4 = new Product { SKU = "SKU-LK-1004", Name = "Wireless Fingerprint Scanner", Description = "Biometric HR attendance scanner", Category = "Security", UnitPriceLkr = 28500.00m, CostPriceLkr = 18000.00m, QuantityInStock = 18, ReorderLevel = 5, Barcode = "793821042" };
                
                context.Products.AddRange(new[] { p1, p2, p3, p4 });

                // Seed Customers
                var c1 = new Customer { Name = "Lanka Tech Systems Ltd", ContactPerson = "Mahesh Bandara", Email = "mahesh@lankatech.lk", Phone = "+94 77 123 4567", Address = "12 Duplication Rd", District = "Colombo", CreditLimitLkr = 2000000m };
                var c2 = new Customer { Name = "Kandy Retail Distributors", ContactPerson = "Saman Kumara", Email = "info@kandyretail.lk", Phone = "+94 81 223 9988", Address = "88 Peradeniya Rd", District = "Kandy", CreditLimitLkr = 1000000m };
                var c3 = new Customer { Name = "Southern Logistics (Pvt) Ltd", ContactPerson = "Dilani Silva", Email = "dsilva@southernlogistics.lk", Phone = "+94 91 432 1100", Address = "14 Matara Rd", District = "Galle", CreditLimitLkr = 1500000m };
                var c4 = new Customer { Name = "Jaffna Agro Supplies", ContactPerson = "K. Ratnam", Email = "ratnam@jaffnaagro.lk", Phone = "+94 21 222 3456", Address = "55 Point Pedro Rd", District = "Jaffna", CreditLimitLkr = 800000m };

                context.Customers.AddRange(new[] { c1, c2, c3, c4 });

                // Seed Employees
                context.Employees.AddRange(new[]
                {
                    new Employee { EmployeeCode = "EMP-001", FirstName = "Kasun", LastName = "Perera", NicNumber = "199238401928", Email = "kasun.p@lankaenterprise.lk", Phone = "+94 77 345 6789", Department = "Engineering", Position = "Senior Software Engineer", BasicSalaryLkr = 250000m, DateOfJoining = DateTime.UtcNow.AddYears(-2) },
                    new Employee { EmployeeCode = "EMP-002", FirstName = "Nimali", LastName = "Fernando", NicNumber = "199582739102", Email = "nimali.f@lankaenterprise.lk", Phone = "+94 71 890 1234", Department = "Finance", Position = "Chief Accountant", BasicSalaryLkr = 310000m, DateOfJoining = DateTime.UtcNow.AddYears(-3) },
                    new Employee { EmployeeCode = "EMP-003", FirstName = "Dinesh", LastName = "Bandara", NicNumber = "198812349876", Email = "dinesh.b@lankaenterprise.lk", Phone = "+94 76 543 2109", Department = "Operations", Position = "Warehouse Logistics Manager", BasicSalaryLkr = 210000m, DateOfJoining = DateTime.UtcNow.AddYears(-1) },
                    new Employee { EmployeeCode = "EMP-004", FirstName = "Ruwani", LastName = "Jayasinghe", NicNumber = "199756473821", Email = "ruwani.j@lankaenterprise.lk", Phone = "+94 75 678 9012", Department = "Sales", Position = "Enterprise Lead Consultant", BasicSalaryLkr = 195000m, DateOfJoining = DateTime.UtcNow.AddMonths(-8) }
                });

                // Seed Invoices
                context.Invoices.AddRange(new[]
                {
                    new Invoice { InvoiceNumber = "INV-LK-2026-001", Customer = c1, IssueDate = DateTime.UtcNow.AddDays(-5), TotalAmountLkr = 525000m, VatAmountLkr = 94500m, PaidAmountLkr = 619500m, Status = "Paid" },
                    new Invoice { InvoiceNumber = "INV-LK-2026-002", Customer = c2, IssueDate = DateTime.UtcNow.AddDays(-2), TotalAmountLkr = 185000m, VatAmountLkr = 33300m, PaidAmountLkr = 0m, Status = "Pending" },
                    new Invoice { InvoiceNumber = "INV-LK-2026-003", Customer = c3, IssueDate = DateTime.UtcNow.AddDays(-1), TotalAmountLkr = 890000m, VatAmountLkr = 160200m, PaidAmountLkr = 1050200m, Status = "Paid" }
                });

                // Seed Leads
                context.Leads.AddRange(new[]
                {
                    new Lead { Title = "Enterprise Server Refresh", CompanyName = "Bank of Ceylon Tech Unit", ContactName = "Sunil Wijesinghe", Email = "sunil@boc.lk", Phone = "+94 11 244 6780", EstimatedValueLkr = 4500000m, Status = "Qualified" },
                    new Lead { Title = "Smart POS Retail Expansion", CompanyName = "Keells Super Outlet Branch", ContactName = "Chitra Wickramasinghe", Email = "chitra@keells.lk", Phone = "+94 11 230 0000", EstimatedValueLkr = 2800000m, Status = "Proposal Sent" },
                    new Lead { Title = "Warehouse Barcode Hardware", CompanyName = "Hayleys Logistics Ltd", ContactName = "Rohan Abeyratne", Email = "rohan@hayleys.lk", Phone = "+94 11 269 6331", EstimatedValueLkr = 1200000m, Status = "Negotiation" }
                });

                // Seed Expenses
                context.Expenses.AddRange(new[]
                {
                    new Expense { Title = "CEB Electricity Bill (Head Office)", Category = "Utilities", AmountLkr = 85000m, ExpenseDate = DateTime.UtcNow.AddDays(-10), ReferenceNumber = "EXP-CEB-2026-07" },
                    new Expense { Title = "SLT Fiber High-Speed Internet", Category = "Utilities", AmountLkr = 35000m, ExpenseDate = DateTime.UtcNow.AddDays(-8), ReferenceNumber = "EXP-SLT-2026-07" },
                    new Expense { Title = "Cloud Server Data Center Hosting", Category = "IT & Cloud", AmountLkr = 120000m, ExpenseDate = DateTime.UtcNow.AddDays(-3), ReferenceNumber = "EXP-AWS-2026-07" }
                });

                await context.SaveChangesAsync();
            }
        }
    }
}
